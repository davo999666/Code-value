import { Router } from "express";
import { asyncHandler } from "../utils/utils";
import type { AuthController } from "../controllers/auth.controller";

export function createAuthRouter(controllers: { auth: AuthController }) {
    const router = Router();

    router.post("/auth/register", asyncHandler(controllers.auth.register));
    router.post("/auth/login", asyncHandler(controllers.auth.login));

    return router;
}