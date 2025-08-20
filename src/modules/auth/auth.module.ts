import { Module, MiddlewareConsumer, RequestMethod } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { UserModule } from "src/modules/users/user.module";
import { NotificationsModule } from "src/modules/notifications/notifications.module";
import { AuthController } from "./controllers/auth.controller";
import { AuthService } from "./services/auth.service";
import { AUTH_SERVICE } from "./services/tokens/jwt-auth.tokens";
import { JwtStrategy } from "src/common/jwt/strategies/jwt.strategy";
import { LocalStrategy } from "src/common/jwt/strategies/local.strategy";

@Module({
    imports: [
        UserModule,
        NotificationsModule,
        PassportModule,
        ConfigModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>("JWT_SECRET"),
                signOptions: {
                    expiresIn: configService.get<string>("JWT_EXPIRES_IN", "24h")
                }
            }),
            inject: [ConfigService]
        })
    ],
    controllers: [AuthController],
    providers: [
        {
            provide: AUTH_SERVICE,
            useClass: AuthService
        },
        AuthService,
        JwtStrategy,
        LocalStrategy,
    ],
    exports: [AUTH_SERVICE, AuthService]
})
export default class AuthModule {}