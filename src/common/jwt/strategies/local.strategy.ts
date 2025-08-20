import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import type { IUserService } from "src/modules/users/services/interfaces/user-service.interface";
import { USER_SERVICE } from "src/modules/users/tokens/user.tokens";
import { Inject } from "@nestjs/common";
import type { IUserResponse } from "./interfaces/user-response.interface";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
    constructor(
        @Inject(USER_SERVICE)
        private readonly userService: IUserService
    ) {
        super({
            usernameField: "email"
        });
    }

    async validate(email: string, password: string): Promise<IUserResponse> {
        const user = await this.userService.findByEmailWithPassword(email);

        if (!user) {
            throw new UnauthorizedException("Invalid credentials");
        }

        const isPasswordValid = await this.userService.validatePassword(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException("Invalid credentials");
        }

        if (user.status !== "active") {
            throw new UnauthorizedException("User account is not active");
        }

        await this.userService.updateLastLogin(user.id);

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            status: user.status,
            emailVerified: user.emailVerified
        };
    }
}
