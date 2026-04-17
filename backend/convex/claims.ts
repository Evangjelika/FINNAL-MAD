// backend/convex/claims.ts

import { query, mutation } from './_generated/server';
import { v } from 'convex/values';

export const claimFood = mutation({
  args: {
    userId: v.id('users'),
    foodId: v.string(),
    foodName: v.string(),
    discount: v.number(),
    isFreeFood: v.boolean()
  },
  async handler(ctx, { userId, foodId, foodName, discount, isFreeFood }) {
    // Generate QR code
    const qrCode = `ZEROBITE_CLAIM_${foodId}_${Date.now()}`;

    // Create claim
    const claimId = await ctx.db.insert('claims', {
      userId,
      foodId,
      foodName,
      discount,
      isFreeFood,
      qrCode,
      status: 'pending',
      claimDate: new Date().toISOString(),
      completedDate: undefined,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
    });

    // Update user claim count
    const user = await ctx.db.get(userId);
    if (user) {
      await ctx.db.patch(userId, {
        claimCount: (user.claimCount || 0) + 1,
        totalFoodClaimed: (user.totalFoodClaimed || 0) + 1
      });
    }

    return { claimId, qrCode };
  }
});

export const verifyClaim = mutation({
  args: {
    qrCode: v.string()
  },
  async handler(ctx, { qrCode }) {
    const claim = await ctx.db
      .query('claims')
      .withIndex('by_qrCode', (q) => q.eq('qrCode', qrCode))
      .first();

    if (!claim) {
      throw new Error('Claim not found');
    }

    if (claim.status !== 'pending') {
      throw new Error('Claim has already been used or expired');
    }

    // Check if expired
    if (new Date(claim.expiresAt) < new Date()) {
      await ctx.db.patch(claim._id, { status: 'expired' });
      throw new Error('Claim has expired');
    }

    // Mark as completed
    await ctx.db.patch(claim._id, {
      status: 'completed',
      completedDate: new Date().toISOString()
    });

    return {
      success: true,
      claimId: claim._id,
      foodName: claim.foodName,
      discount: claim.discount,
      isFreeFood: claim.isFreeFood
    };
  }
});

export const getUserClaims = query({
  args: {
    userId: v.id('users')
  },
  async handler(ctx, { userId }) {
    return await ctx.db
      .query('claims')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .collect();
  }
});

export const getClaimsByStatus = query({
  args: {
    status: v.union(
      v.literal('pending'),
      v.literal('completed'),
      v.literal('expired'),
      v.literal('cancelled')
    )
  },
  async handler(ctx, { status }) {
    return await ctx.db
      .query('claims')
      .withIndex('by_status', (q) => q.eq('status', status))
      .collect();
  }
});

export const getClaimByQRCode = query({
  args: {
    qrCode: v.string()
  },
  async handler(ctx, { qrCode }) {
    return await ctx.db
      .query('claims')
      .withIndex('by_qrCode', (q) => q.eq('qrCode', qrCode))
      .first();
  }
});

export const cancelClaim = mutation({
  args: {
    claimId: v.id('claims')
  },
  async handler(ctx, { claimId }) {
    const claim = await ctx.db.get(claimId);

    if (!claim) {
      throw new Error('Claim not found');
    }

    if (claim.status === 'completed') {
      throw new Error('Cannot cancel a completed claim');
    }

    await ctx.db.patch(claimId, {
      status: 'cancelled'
    });

    return true;
  }
});

export const getClaimStatistics = query({
  async handler(ctx) {
    const allClaims = await ctx.db.query('claims').collect();

    return {
      totalClaims: allClaims.length,
      completedClaims: allClaims.filter((c) => c.status === 'completed').length,
      pendingClaims: allClaims.filter((c) => c.status === 'pending').length,
      expiredClaims: allClaims.filter((c) => c.status === 'expired').length,
      cancelledClaims: allClaims.filter((c) => c.status === 'cancelled').length
    };
  }
});
