// backend/convex/location.ts

import { query } from './_generated/server';
import { v } from 'convex/values';

export const getNearbyFoods = query({
  args: {
    latitude: v.number(),
    longitude: v.number(),
    maxDistance: v.optional(v.number())
  },
  async handler(ctx, { latitude, longitude, maxDistance = 10 }) {
    const foods = await ctx.db.query('foods').collect();

    // Calculate distance using Haversine formula
    const R = 6371; // Earth radius in km
    const foodsWithDistance = foods
      .map((food) => {
        const dLat = ((food.latitude - latitude) * Math.PI) / 180;
        const dLon = ((food.longitude - longitude) * Math.PI) / 180;
        const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos((latitude * Math.PI) / 180) *
            Math.cos((food.latitude * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;

        return {
          ...food,
          distance: Math.round(distance * 10) / 10
        };
      })
      .filter((f) => f.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance);

    return foodsWithDistance;
  }
});

export const getDiscountFoods = query({
  args: {
    minDiscount: v.optional(v.number())
  },
  async handler(ctx, { minDiscount = 25 }) {
    const foods = await ctx.db.query('foods').collect();
    return foods.filter((f) => f.discount >= minDiscount);
  }
});

export const getFreeFoods = query({
  async handler(ctx) {
    const foods = await ctx.db.query('foods').collect();
    return foods.filter((f) => f.freeFood === true);
  }
});

export const getFoodById = query({
  args: {
    foodId: v.string()
  },
  async handler(ctx, { foodId }) {
    const foods = await ctx.db.query('foods').collect();
    return foods.find((f) => f.id === foodId);
  }
});

export const searchFoodsByCategory = query({
  args: {
    category: v.union(v.literal('Restaurant'), v.literal('Supermarket'))
  },
  async handler(ctx, { category }) {
    return await ctx.db.query('foods').withIndex('by_category', (q) => q.eq('category', category)).collect();
  }
});
