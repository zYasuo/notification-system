import { Body, Controller, Post, Inject, UseGuards, Request, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { CreateUserDTO } from "src/modules/users/services/DTOs/create-user.dto";
import { RefreshTokenDTO } from "../DTOs/refresh-token.dto";
import { LogoutDTO } from "../DTOs/logout.dto";
import type { IUserService } from "src/modules/users/services/interfaces/user-service.interface";
import { USER_SERVICE } from "src/modules/users/tokens/user.tokens";

import { LocalAuthGuard } from "../../../common/jwt/guards/local-auth.guard";
import { JwtAuthGuard } from "../../../common/jwt/guards/jwt-auth.guard";
import { AUTH_SERVICE } from "../services/tokens/jwt-auth.tokens";
import type { IAuthService } from "../services/interfaces/jwt-auth-service.interface";
import { INOTIFICATIONS_SERVICE } from "../../notifications/tokens/notifications.tokens";
import type { INotificationService } from "src/modules/notifications/services/interface/notification-service.interface";
import type { IUserResponse } from "src/common/jwt/strategies/interfaces/user-response.interface";
import { IJwtResponse, IRefreshTokenResponse } from "src/common/jwt/strategies/interfaces/jwt-response.interface";

@Controller("auth")
export class AuthController {
    constructor(
        @Inject(USER_SERVICE)
        private readonly userService: IUserService,
        @Inject(AUTH_SERVICE)
        private readonly authService: IAuthService,
        @Inject(INOTIFICATIONS_SERVICE)
        private readonly notificationsService: INotificationService
    ) {}

    @Post("signin")
    @HttpCode(HttpStatus.CREATED)
    async signin(@Body() signinDTO: CreateUserDTO) {
        const user = await this.userService.create(signinDTO);

        await this.notificationsService.createNotification({
            type: "email",
            userId: user.id,
            title: "Bem-vindo à nossa plataforma! 🎉",
            message: `Olá ${user.name}! Seu cadastro foi realizado com sucesso.`,
            priority: "normal",
            data: {
                template: "welcome",
                userName: user.name
            }
        });

        return user;
    }

    @UseGuards(LocalAuthGuard)
    @Post("login")
    @HttpCode(HttpStatus.OK)
    async login(@Request() req: { user: IUserResponse }): Promise<IJwtResponse> {
        const user = req.user;

        const tokenPair = this.authService.generateTokenPair(user);

        const expiresIn = 15 * 60;

        await this.notificationsService.createNotification({
            type: "email",
            userId: user.id,
            title: "Login realizado com sucesso",
            message: `Bem-vindo de volta, ${user.name}!`,
            priority: "low",
            data: {
                loginTime: new Date().toISOString(),
                deviceInfo: "Web Browser"
            }
        });

        return {
            access_token: tokenPair.accessToken,
            refresh_token: tokenPair.refreshToken,
            expires_in: expiresIn,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                status: user.status,
                emailVerified: user.emailVerified
            }
        };
    }

    @Post("refresh")
    @HttpCode(HttpStatus.OK)
    async refreshToken(@Body() refreshTokenDto: RefreshTokenDTO): Promise<IRefreshTokenResponse> {
        const { refreshToken } = refreshTokenDto;

        const newAccessToken = this.authService.refreshAccessToken(refreshToken);

        const expiresIn = 15 * 60;

        return {
            access_token: newAccessToken,
            expires_in: expiresIn
        };
    }

    @Post("logout")
    @HttpCode(HttpStatus.OK)
    async logout(@Body() logoutDto: LogoutDTO): Promise<{ message: string }> {
        const { refreshToken } = logoutDto;

        this.authService.logout(refreshToken);

        return { message: "Logout realizado com sucesso" };
    }

    @UseGuards(JwtAuthGuard)
    @Get("profile")
    @HttpCode(HttpStatus.OK)
    getProfile(@Request() req: { user: IUserResponse }): IUserResponse {
        return req.user;
    }

    @UseGuards(JwtAuthGuard)
    @Post("validate")
    @HttpCode(HttpStatus.OK)
    validateToken(): { valid: boolean; message: string } {
        return { valid: true, message: "Token válido" };
    }
}
