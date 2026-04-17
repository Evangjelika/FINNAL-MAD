// backend/convex/schema.ts

import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  users: defineTable({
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
    eligibilityScore: v.number(),
    claimCount: v.number(),
    totalFoodClaimed: v.number(),
    createdAt: v.string(),
    lastUpdated: v.string()
  })
    .index('by_email', ['email'])
    .index('by_location', ['location']),

  foods: defineTable({
    name: v.string(),
    category: v.union(v.literal('Restaurant'), v.literal('Supermarket')),
    latitude: v.number(),
    longitude: v.number(),
    address: v.string(),
    phone: v.string(),
    discount: v.union(v.literal(25), v.literal(50), v.literal(75)),
    freeFood: v.boolean(),
    description: v.string(),
    imageUrl: v.string(),
    createdAt: v.string(),
    updatedAt: v.string()
  })
    .index('by_category', ['category'])
    .index('by_location', ['latitude', 'longitude']),

  claims: defineTable({
    userId: v.id('users'),
    foodId: v.string(),
    foodName: v.string(),
    discount: v.number(),
    isFreeFood: v.boolean(),
    qrCode: v.string(),
    status: v.union(
      v.literal('pending'),
      v.literal('completed'),
      v.literal('expired'),
      v.literal('cancelled')
    ),
    claimDate: v.string(),
    completedDate: v.optional(v.string()),
    expiresAt: v.string()
  })
    .index('by_user', ['userId'])
    .index('by_qrCode', ['qrCode'])
    .index('by_status', ['status']),

  eligibilityLogs: defineTable({
    userId: v.id('users'),
    status: v.union(
      v.literal('Eligible'),
      v.literal('Limited Access'),
      v.literal('Not Eligible')
    ),
    score: v.number(),
    ruleBasedScore: v.number(),
    aiScore: v.number(),
    factors: v.array(v.string()),
    changedAt: v.string()
  }).index('by_user', ['userId']),

  admins: defineTable({
    email: v.string(),
    name: v.string(),
    role: v.union(v.literal('admin'), v.literal('moderator')),
    createdAt: v.string()
  }).index('by_email', ['email'])
});
