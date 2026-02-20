import { z } from "zod";

export const registerSchema = z.object({
    email: z.email(),
    password: z.string().min(2, "Password must be at least 6 characters").max(10, "Password must be at most 10 characters"),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1, "Password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;