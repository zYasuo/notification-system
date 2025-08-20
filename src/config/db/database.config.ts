import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { join } from "path";

export const databaseConfig: TypeOrmModuleOptions = {
    type: "postgres",
    host: process.env.DATABASE_HOST || "localhost",
    port: process.env.DATABASE_PORT ? Number(process.env.DATABASE_PORT) : 5432,
    username: process.env.DATABASE_USERNAME || "postgres",
    password: process.env.DATABASE_PASSWORD || "password",
    database: process.env.DATABASE_NAME || "notification_system",
    entities: [join(__dirname, "../database/entities/*.entity{.ts,.js}")],
    migrations: [join(__dirname, "../database/migrations/*{.ts,.js}")],
    synchronize: process.env.NODE_ENV === "development",
    logging: process.env.NODE_ENV === "development",
    ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
};
