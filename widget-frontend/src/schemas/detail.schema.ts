import { z } from "zod";

export const detailSchema = z.object({
  firstName: z.string().trim().min(2, "First name must be at least 2 characters"),
  lastName: z.string().trim().min(2, "Last name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number must be at least 7 digits")
    .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number"),
  message: z.string().trim().max(500, "Message must be under 500 characters").optional(),
});