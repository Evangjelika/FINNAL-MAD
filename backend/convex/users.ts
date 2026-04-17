// backend/convex/users.ts

import { query, mutation } from './_generated/server';
import { v } from 'convex/values';

export const getUserByEmail = query({
  args: {
    email: v.string()
  },
  async handler(ctx, { email }) {
    return await ctx.db
      .query('users')
      .withIndex('by_email', (q) => q.eq('email', email))
      .first();
  }
});

export const getUserById = query({
  args: {
    userId: v.id('users')
  },
  async handler(ctx, { userId }) {
    return await ctx.db.get(userId);
  }
});

export const createUser = mutation({
  args: {
    email: v.string(),
    name: v.string(),
    phone: v.string(),
    income: v.number(),
    dependents: v.number(),
    employmentStatus: v.union(
      v.literal('employed'),
      v.literal('unemployed'),
      v.literal('part-time'),
      v.literal('self-employed')
    ),
    location: v.string(),
    latitude: v.number(),
    longitude: v.number(),
    eligibilityStatus: v.union(
      v.literal('Eligible'),
      v.literal('Limited Access'),
      v.literal('Not Eligible')
    ),
    eligibilityScore: v.number()
  },
  async handler(
    ctx,
    {
      email,
      name,
      phone,
      income,
      dependents,
      employmentStatus,
      location,
      latitude,
      longitude,
      eligibilityStatus,
      eligibilityScore
    }
  ) {
    const existing = await ctx.db
      .query('users')
      .withIndex('by_email', (q) => q.eq('email', email))
      .first();

    if (existing) {
      throw new Error('User already exists');
    }

    const userId = await ctx.db.insert('users', {
      email,
      name,
      phone,
      income,
      dependents,
      employmentStatus,
      location,
      latitude,
      longitude,
      eligibilityStatus,
      eligibilityScore,
      claimCount: 0,
      totalFoodClaimed: 0,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    });

    return userId;
  }
});

export const updateUserEligibility = mutation({
  args: {
    userId: v.id('users'),
    status: v.union(
      v.literal('Eligible'),
      v.literal('Limited Access'),
      v.literal('Not Eligible')
    ),
    score: v.number()
  },
  async handler(ctx, { userId, status, score }) {
    await ctx.db.patch(userId, {
      eligibilityStatus: status,
      eligibilityScore: score,
      lastUpdated: new Date().toISOString()
    });

    // Log eligibility change
    await ctx.db.insert('eligibilityLogs', {
      userId,
      status,
      score,
      ruleBasedScore: score,
      aiScore: score,
      factors: [],
      changedAt: new Date().toISOString()
    });

    return true;
  }
});

export const updateUserLocation = mutation({
  args: {
    userId: v.id('users'),
    latitude: v.number(),
    longitude: v.number()
  },
  async handler(ctx, { userId, latitude, longitude }) {
    await ctx.db.patch(userId, {
      latitude,
      longitude,
      lastUpdated: new Date().toISOString()
    });
    return true;
  }
});

export const getUsersByLocation = query({
  args: {
    location: v.string()
  },
  async handler(ctx, { location }) {
    return await ctx.db
      .query('users')
      .withIndex('by_location', (q) => q.eq('location', location))
      .collect();
  }
});

export const getUserEligibilityHistory = query({
  args: {
    userId: v.id('users')
  },
  async handler(ctx, { userId }) {
    return await ctx.db
      .query('eligibilityLogs')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .collect();
  }
});
