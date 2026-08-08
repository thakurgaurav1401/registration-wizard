import { z } from "zod";

export const wizardSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name is required"),
    lastName: z.string().trim().min(1, "Last name is required"),
    dob: z
      .string()
      .min(1, "Date of birth is required")
      .refine((val) => new Date(val) <= new Date(), {
        message: "Date of birth cannot be in the future",
      }),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email address (must contain @)"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

// Which fields belong to which step, used to scope validation/"Next" gating
export const STEP_FIELDS = {
  1: ["firstName", "lastName", "dob"],
  2: ["email", "password", "confirmPassword"],
};
