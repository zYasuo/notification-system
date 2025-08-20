import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ThrottlerModule } from "@nestjs/throttler";
import { databaseConfig } from "./config/database.config";
import AuthModule from "./modules/auth/auth.module";
import NotificationsModule from "./modules/notifications/notifications.module";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true
        }),
        TypeOrmModule.forRoot(databaseConfig),
        ThrottlerModule.forRoot([
            {
                ttl: 60000,
                limit: 10
            }
        ]),
        AuthModule,
        NotificationsModule
    ],
    controllers: [],
    providers: []
})
export class AppModule {}
