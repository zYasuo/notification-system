import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { USER_SERVICE } from "src/modules/users/tokens/user.tokens";
import { AUTH_SERVICE } from "src/modules/auth/services/tokens/jwt-auth.tokens";
import type { IAuthService } from "src/modules/auth/services/interfaces/jwt-auth-service.interface";
import { Inject } from "@nestjs/common";
import type { IJwtPayload } from "./interfaces/jwt-payload.interface";
import type { IUserResponse } from "./interfaces/user-response.interface";
import type { IUserService } from "src/modules/users/services/interfaces/user-service.interface";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private readonly configService: ConfigService,
        @Inject(USER_SERVICE)
        private readonly userService: IUserService,
        @Inject(AUTH_SERVICE)
        private readonly authService: IAuthService
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>("JWT_SECRET") || "fallback-secret",
            passReqToCallback: true
        });
    }

    async validate(request: Request, payload: IJwtPayload): Promise<IUserResponse> {
        if (payload.type !== "access") {
            throw new UnauthorizedException("Invalid token type");
        }

        const token = request.headers.get("authorization")?.replace("Bearer ", "");
        if (token && this.authService.isTokenBlacklisted(token)) {
            throw new UnauthorizedException("Token has been revoked");
        }

        const user = await this.userService.findById(payload.sub);

        if (!user) {
            throw new UnauthorizedException("User not found");
        }

        if (user.status !== "active") {
            throw new UnauthorizedException("User account is not active");
        }

        return {
            id: user.id,
            email: user.email,
            name: user.name,
            status: user.status,
            emailVerified: user.emailVerified
        };
    }
}
