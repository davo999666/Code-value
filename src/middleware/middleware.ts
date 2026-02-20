import type { Request, Response, NextFunction } from "express";
import { verifyJwt, type JwtUser } from "../utils/utils";

// Extend Express Request locally (module-scoped) and export for controller typing if desired.
export type AuthedRequest = Request & { user?: JwtUser };

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
    const header = req.headers.authorization;

    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing or invalid Authorization header" });
    }

    const token = header.slice("Bearer ".length);

    try {
        req.user = verifyJwt(token);
        next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}

// Central error handler
export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction) {
    // zod validation errors
    if (err?.name === "ZodError") {
        return res.status(400).json({ message: "Validation error", details: err.issues });
    }

    const status = typeof err?.status === "number" ? err.status : 500;
    const message = status === 500 ? "Internal server error" : (err?.message ?? "Error");

    if (status === 500) console.error(err);
    res.status(status).json({ message });
}