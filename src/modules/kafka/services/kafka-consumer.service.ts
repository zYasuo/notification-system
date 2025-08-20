import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Kafka, Consumer } from "kafkajs";
import { IKafkaConsumerService } from "./interface/kafka-consumer.interface";
import { INotificationMessage } from "./interface/kafka-service.interface";

@Injectable()
export class KafkaConsumerService implements IKafkaConsumerService, OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(KafkaConsumerService.name);
    private kafka: Kafka;
    private consumer: Consumer;
    private isConnected = false;
    private isConsumerRunning = false;

    constructor(private readonly configService: ConfigService) {
        this.kafka = new Kafka({
            clientId: this.configService.get<string>("KAFKA_CLIENT_ID", `notification-consumer-${crypto.randomUUID()}`),
            brokers: this.configService.get<string>("KAFKA_BROKERS", "localhost:9092").split(",")
        });

        this.consumer = this.kafka.consumer({
            groupId: this.configService.get<string>("KAFKA_GROUP_ID", "notification-consumers")
        });
    }

    async onModuleInit(): Promise<void> {
        try {
            await this.consumer.connect();
            this.isConnected = true;
        } catch (error) {
            this.logger.error("Failed to initialize Kafka Consumer service", error.stack);
            throw error;
        }
    }

    async onModuleDestroy(): Promise<void> {
        await this.disconnect();
    }

    async onMessage(callback: (message: INotificationMessage) => Promise<void>): Promise<void> {
        if (!this.isConnected) {
            this.logger.error("Attempted to start consumer while Kafka Consumer is not connected");
            throw new Error("Kafka Consumer is not connected");
        }

        if (this.isConsumerRunning) {
            this.logger.warn("Consumer is already running");
            return;
        }

        this.isConsumerRunning = true;

        try {
            await this.consumer.subscribe({ topic: "email-notifications", fromBeginning: false });

            await this.consumer.run({
                eachMessage: async ({ topic, partition, message }) => {
                    try {
                        const notification: INotificationMessage = JSON.parse(message.value?.toString() || "{}");
                        await callback(notification);
                    } catch (error) {
                        this.logger.error(`Error processing message from topic ${topic}`, {
                            error: error.message,
                            partition,
                            topic,
                            messageKey: message.key?.toString()
                        });
                    }
                }
            });
        } catch (error) {
            this.isConsumerRunning = false;
            this.logger.error("Failed to start Kafka consumer", error.stack);
            throw error;
        }
    }

    async subscribeToTopic(topic: string, fromBeginning: boolean = false): Promise<void> {
        if (!this.isConnected) {
            throw new Error("Kafka Consumer is not connected");
        }

        try {
            await this.consumer.subscribe({ topic, fromBeginning });
        } catch (error) {
            this.logger.error(`Failed to subscribe to topic: ${topic}`, error.stack);
            throw error;
        }
    }

    async disconnect(): Promise<void> {
        try {
            if (this.isConnected) {
                await this.consumer.disconnect();
                this.isConnected = false;
                this.isConsumerRunning = false;
            }
        } catch (error) {
            this.logger.error("Error disconnecting Kafka Consumer", error.stack);
        }
    }

    isRunning(): boolean {
        return this.isConsumerRunning;
    }
}
