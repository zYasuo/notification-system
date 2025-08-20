import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { EmailService } from "./service/email.service";
import { IEMAIL_SERVICE } from "./tokens/email.token";

@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: IEMAIL_SERVICE,
            useClass: EmailService
        }
    ],
    exports: [IEMAIL_SERVICE]
})
export class EmailModule {}
