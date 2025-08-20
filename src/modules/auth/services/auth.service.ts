import { Injectable, UnauthorizedException, BadRequestException } from "@nestjs/common";
import { JwtService as NestJwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { IAuthService, ITokenPair } from "./interfaces/jwt-auth-service.interface";
import { IUserResponse } from "src/common/jwt/strategies/interfaces/user-response.interface";
import { IJwtPayload } from "src/common/jwt/strategies/interfaces/jwt-payload.interface";

@Injectable()
export class AuthService implements IAuthService {
    private readonly blacklistedTokens = new Set<string>();

    constructor(
        private readonly jwtService: NestJwtService,
        private readonly configService: ConfigService
    ) {}

    generateTokenPair(user: IUserResponse): ITokenPair {
        const accessTokenPayload = {
            sub: user.id,
            email: user.email,
            name: user.name,
            status: user.status,
            type: "access"
        };

        const refreshTokenPayload = {
            sub: user.id,
            email: user.email,
            type: "refresh"
        };

        const accessToken = this.jwtService.sign(accessTokenPayload, {
            expiresIn: this.configService.get<string>("JWT_ACCESS_EXPIRES_IN", "15m")
        });

        const refreshToken = this.jwtService.sign(refreshTokenPayload, {
            expiresIn: this.configService.get<string>("JWT_REFRESH_EXPIRES_IN", "7d")
        });

        return { accessToken, refreshToken };
    }

    generateToken(user: IUserResponse): string {
        const payload = {
            sub: user.id,
            email: user.email,
            name: user.name,
            status: user.status,
            type: "access"
        };

        return this.jwtService.sign(payload, {
            expiresIn: this.configService.get<string>("JWT_ACCESS_EXPIRES_IN", "15m")
        });
    }

    verifyToken(token: string): IJwtPayload {
        try {
            if (this.blacklistedTokens.has(token)) {
                throw new UnauthorizedException("Token has been revoked");
            }

            const payload = this.jwtService.verify(token);

            if (payload.type !== "access") {
                throw new UnauthorizedException("Invalid token type");
            }

            return payload;
        } catch (error) {
            if (error instanceof UnauthorizedException) {
                throw error;
            }
            throw new UnauthorizedException("Invalid or expired token");
        }
    }

    verifyRefreshToken(refreshToken: string): IJwtPayload {
        try {
            if (this.blacklistedTokens.has(refreshToken)) {
                throw new UnauthorizedException("Refresh token has been revoked");
            }

            const payload = this.jwtService.verify(refreshToken);

            if (payload.type !== "refresh") {
                throw new UnauthorizedException("Invalid refresh token");
            }

            return payload;
        } catch (error) {
            if (error instanceof UnauthorizedException) {
                throw error;
            }
            throw new UnauthorizedException("Invalid or expired refresh token");
        }
    }

    refreshAccessToken(refreshToken: string): string {
        const payload = this.verifyRefreshToken(refreshToken);

        const accessTokenPayload = {
            sub: payload.sub,
            email: payload.email,
            type: "access"
        };

        return this.jwtService.sign(accessTokenPayload, {
            expiresIn: this.configService.get<string>("JWT_ACCESS_EXPIRES_IN", "15m")
        });
    }

    logout(refreshToken: string): void {
        try {
            const payload = this.jwtService.verify(refreshToken);

            this.blacklistedTokens.add(refreshToken);
        } catch (error) {
            throw new BadRequestException("Invalid refresh token");
        }
    }

    getUserIdFromToken(token: string): string {
        const payload = this.verifyToken(token);
        return payload.sub;
    }

    isTokenBlacklisted(token: string): boolean {
        return this.blacklistedTokens.has(token);
    }
}
