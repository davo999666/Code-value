import {randomUUID} from "crypto";

export type User = {
    id: string;
    email: string;
    passwordHash: string;
};

export type PublicUser = {
    id: string;
    email: string;
};

export class UsersService {
    private usersByEmail = new Map<string, User>();

    findByEmail(email: string): User | undefined {
        return this.usersByEmail.get(email.toLowerCase());
    }

    create(email: string, passwordHash: string): User {
        const user: User = {
            id: randomUUID(),
            email: email.toLowerCase(),
            passwordHash,
        };
        this.usersByEmail.set(user.email, user);
        return user;
    }

    toPublic(user: User): PublicUser {
        return { id: user.id, email: user.email };
    }
}