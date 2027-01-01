import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Please enter your password."),
  portal: z.enum(["customer", "admin"]),
});

export const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+91/, ""))
    .refine((v) => /^[6-9]\d{9}$/.test(v), {
      message: "Please enter a valid 10-digit Indian mobile number.",
    }),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(72, "Password is too long."),
});

export const orderStatusSchema = z.object({
  status: z.enum(["Placed", "Confirmed", "Dispatched", "Delivered"]),
});
