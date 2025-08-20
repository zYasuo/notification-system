import { KafkaOptions, Transport } from "@nestjs/microservices";

export const kafkaConfig: KafkaOptions = {
    transport: Transport.KAFKA,
    options: {
        client: {
            clientId: process.env.KAFKA_CLIENT_ID || "notification-system",
            brokers: (process.env.KAFKA_BROKERS || "localhost:9092").split(",")
        },
        consumer: {
            groupId: process.env.KAFKA_GROUP_ID || "notification-consumers"
        },
        producer: {
            allowAutoTopicCreation: true
        }
    }
};

export const KAFKA_TOPICS = {
    NOTIFICATIONS: "notifications",
    USER_EVENTS: "user-events",
    SYSTEM_EVENTS: "system-events"
} as const;

export const NOTIFICATION_TYPES = {
    INFO: "info",
    SUCCESS: "success",
    WARNING: "warning",
    ERROR: "error",
    URGENT: "urgent"
} as const;
