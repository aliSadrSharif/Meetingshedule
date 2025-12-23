// Query keys for the API
export const queryKeys = {
  auth: {
    me: ["me"] as const,
  },
} as const;

// API endpoints for the API
export const apiEndpoints = {
  contactMethods: "/api/contact-methods",
  scheduleTimes: "/api/schedule-times",
  meetings: "/api/meetings",
} as const;

// Cache config for the API
export const cacheConfig = {
  staleTime: {
    default: 5 * 60 * 1000, // 5 minutes
    short: 1 * 60 * 1000, // 1 minute
    medium: 5 * 60 * 1000, // 5 minutes
    long: 15 * 60 * 1000, // 15 minutes
  },
  gcTime: {
    default: 30 * 60 * 1000, // 30 minutes
    short: 10 * 60 * 1000, // 10 minutes
    medium: 30 * 60 * 1000, // 30 minutes
    long: 60 * 60 * 1000, // 60 minutes
  },
} as const;

// Types for the API
export type QueryKeys = typeof queryKeys;
export type ApiEndpoints = typeof apiEndpoints;
export type CacheConfig = typeof cacheConfig;
