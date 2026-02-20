import { Router } from "express";
import { asyncHandler } from "../utils/utils";
import { requireAuth } from "../middleware/middleware";
import type { UsersController } from "../controllers/users.controller";

export function createUsersRouter(controllers: { users: UsersController }) {
    const router = Router();

    router.get("/users/me", requireAuth, asyncHandler(controllers.users.me));

    return router;
}