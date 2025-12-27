export const queryKeys = {
  contactMethods: ["contact-methods"] as const,
  scheduleTimes: ["schedule-times"] as const,
  meeting: (id: number | string) => ["meeting", id] as const,
};
