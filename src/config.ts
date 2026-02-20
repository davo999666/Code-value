// src/config.ts
import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";

dotenv.config();

function mustGet(key: string): string {
    const v = process.env[key];
    if (!v) throw new Error(`Missing env var: ${key}`);
    return v;
}

export const config: {
    port: number;
    jwtSecret: string;
    jwtExpiresIn: SignOptions["expiresIn"];
} = {
    port: Number(process.env.PORT ?? 3000),
    jwtSecret: mustGet("JWT_SECRET"),
    jwtExpiresIn: (process.env.JWT_EXPIRES_IN ?? "1h") as SignOptions["expiresIn"],
};