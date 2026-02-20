import bcrypt from "bcryptjs";
import {signJwt} from "../utils/utils";
import {UsersService} from "./users.service";

export class AuthService {
    constructor(private readonly usersService: UsersService) {}

    async register(email: string, password: string) {
        const existing = this.usersService.findByEmail(email);
        if (existing) {
            const err = new Error("Email already in use");
            (err as any).status = 409;
            throw err;
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user = this.usersService.create(email, passwordHash);

        const accessToken = signJwt({ sub: user.id, email: user.email });
        return { user: this.usersService.toPublic(user), accessToken };
    }

    async login(email: string, password: string) {
        const user = this.usersService.findByEmail(email);
        if (!user) {
            const err = new Error("Invalid email or password");
            (err as any).status = 401;
            throw err;
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            const err = new Error("Invalid email or password");
            (err as any).status = 401;
            throw err;
        }

        const accessToken = signJwt({ sub: user.id, email: user.email });
        return { user: this.usersService.toPublic(user), accessToken };
    }
}