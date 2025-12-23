import { z } from "zod";

export const meetingSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be written" }),
  lastName: z.string().min(2, { message: "Last name must be written" }),
  email: z.string().email({ message: "Enter a valid email" }),
  date: z.string().min(1, { message: "Select a date" }),
  time: z.string().min(1, { message: "Select a time" }),
  notes: z
    .string()
    .max(250, { message: "Notes must be 250 characters or less" })
    .or(z.literal(""))
    .optional(),
});

export type MeetingFormValues = z.infer<typeof meetingSchema>;
