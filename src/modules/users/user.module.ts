import { Module } from "@nestjs/common";
import { UserService } from "./services/user.service";
import { UserRepository } from "./repositories/user.repository";
import { USER_REPOSITORY, USER_SERVICE } from "./tokens/user.tokens";
import { DatabaseModule } from "../database/database.module";
import { UserController } from "./controller/user.controller";

@Module({
    imports: [DatabaseModule],
    controllers: [UserController],
    providers: [
        {
            provide: USER_REPOSITORY,
            useClass: UserRepository
        },
        {
            provide: USER_SERVICE,
            useClass: UserService
        }
    ],
    exports: [USER_REPOSITORY, USER_SERVICE]
})
export class UserModule {}
