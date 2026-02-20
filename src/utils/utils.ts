import jwt from "jsonwebtoken";
import { config } from "../config";

// Types live inside the module; exported because other modules need them.
export type JwtUser = {
    sub: string;   // userId
    email: string;
};

export function signJwt(payload: JwtUser): string {
    return jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
}

export function verifyJwt(token: string): JwtUser {
    return jwt.verify(token, config.jwtSecret) as JwtUser;
}

// Small helper to avoid repeating try/catch in controllers
export function asyncHandler<TReq, TRes>(
    fn: (req: TReq, res: TRes) => Promise<void>
) {
    return (req: any, res: any, next: any) => {
        fn(req, res).catch(next);
    };
}