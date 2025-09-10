import { z } from "zod/v4";

export const loginSchema = z.object({
  email: z.email({error: "Please enter a valid email"}),
  password: z.string({error: "Password length should be at least 4 and at most 32 characters"}).min(4).max(32),
});

export const registerSchema = z
  .object({
    email: z.email(),
    password: z.string().min(4).max(32),
    confirmPassword: z.string().min(4).max(32),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type loginSchemaType = z.infer<typeof loginSchema>
export type registerSchemaType = z.infer<typeof registerSchema>
