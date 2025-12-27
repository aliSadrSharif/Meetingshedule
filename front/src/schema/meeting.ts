import { z } from "zod";

const phoneRegex =
  /^(\+?\d{1,3}[\s-]?)?(\(?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{3,4}$/;

export const meetingSchema = z
  .object({
    firstName: z.string().min(2, { message: "First name must be written" }),
    lastName: z.string().min(2, { message: "Last name must be written" }),
    email: z.string().email({ message: "Enter a valid email" }),

    contactMethod: z.string().min(1, { message: "Select a contact method" }),
    scheduleTime: z.string().min(1, { message: "Select a time" }),

    contactMethodLabel: z.string().optional(),

    contactValue: z.string().min(1, { message: "Enter contact's value" }),
    scheduleDate: z.string().min(1, { message: "Select a date" }),

    purpose: z
      .string()
      .max(250, { message: "Notes must be 250 characters or less" })
      .or(z.literal(""))
      .optional(),
  })
  .superRefine((data, ctx) => {
    const label = (data.contactMethodLabel || "").toLowerCase();

    if (label.includes("email")) {
      const emailOk = z.string().email().safeParse(data.contactValue).success;
      if (!emailOk) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactValue"],
          message: "Enter a valid email",
        });
      }
    } else {
      const v = data.contactValue.trim();
      if (!phoneRegex.test(v)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contactValue"],
          message: "Enter a valid phone number",
        });
      }
    }
  });

export type MeetingFormValues = z.infer<typeof meetingSchema>;
