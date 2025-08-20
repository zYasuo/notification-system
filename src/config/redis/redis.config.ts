import { RedisOptions } from "ioredis";

export const redisConfig: RedisOptions = {
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "6379"),
    password: process.env.REDIS_PASSWORD || undefined
};

export const REDIS_KEYS = {
    USER_SESSION: "user:session:",
    USER_NOTIFICATIONS: "user:notifications:",
    WEBSOCKET_CONNECTIONS: "websocket:connections:",
    NOTIFICATION_TEMPLATES: "notification:templates:"
} as const;
