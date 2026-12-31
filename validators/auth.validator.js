import { z } from "zod";

export const userSchema = z.object({
  firstName: z
    .string()
    .min(3, "first name must be at least 3 characters")
    .max(100, "first name must be less than 100 characters"),

  lastName: z
    .string()
    .min(3, "last name must be at least 3 characters")
    .max(100, "last name must be less than 100 characters"),

  location: z
    .string()
    .optional()
    .default(""),

  occupation: z
    .string()
    .optional()
    .default(""),

  email: z
    .string()
    .email("provide valid email id"),

  password: z
    .string()
    .min(1, "provide password"),

  profile_pic: z.any(),

  profileViews: z
    .number()
    .min(0)
    .optional()
    .default(0),

  profileImpressions: z
    .number()
    .min(0)
    .optional()
    .default(0),
});
export const userLoginSchema = z.object({
  
  email: z
    .string()
    .email("provide valid email id"),

  password: z
    .string()
    .min(1, "provide password"),
});