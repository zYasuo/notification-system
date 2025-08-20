import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../../models/entities/user.entity";
import { DatabaseService } from "./services/database.service";
import { DATABASE_SERVICE } from "./tokens/database.tokens";

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [
        {
            provide: DATABASE_SERVICE,
            useClass: DatabaseService
        },
        DatabaseService
    ],
    exports: [DATABASE_SERVICE, DatabaseService]
})
export class DatabaseModule {}
