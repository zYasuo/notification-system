import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { NotificationsController } from "./controller/notifications.controller";
import { INOTIFICATIONS_SERVICE } from "./tokens/notifications.tokens";
import { NotificationsService } from "./services/notifications.service";
import { KafkaModule } from "../kafka/kafka.module";
import { EmailModule } from "../email/email.module";

@Module({
    imports: [ConfigModule, KafkaModule, EmailModule],
    controllers: [NotificationsController],
    providers: [
        {
            provide: INOTIFICATIONS_SERVICE,
            useClass: NotificationsService
        }
    ],
    exports: [INOTIFICATIONS_SERVICE]
})
export default class NotificationsModule {}
