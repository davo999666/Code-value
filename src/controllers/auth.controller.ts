import type { Request, Response } from "express";
import type { AuthService } from "../services/auth.service";
import { loginSchema, registerSchema } from "../validation/validation";

export class AuthController {
    constructor(private readonly authService: AuthService) {}

    register = async (req: Request, res: Response) => {
        const data = registerSchema.parse(req.body);
        const result = await this.authService.register(data.email, data.password);
        res.status(201).json(result);
    };

    login = async (req: Request, res: Response) => {
        const data = loginSchema.parse(req.body);
        const result = await this.authService.login(data.email, data.password);
        res.status(200).json(result);
    };
}