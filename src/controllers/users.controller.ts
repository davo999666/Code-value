import type { Response } from "express";
import type { AuthedRequest } from "../middleware/middleware";

export class UsersController {
    me = async (req: AuthedRequest, res: Response) => {
        res.status(200).json({ user: req.user });
    };
}