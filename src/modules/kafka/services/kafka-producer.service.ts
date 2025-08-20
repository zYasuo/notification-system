import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Kafka, Producer, Partitioners } from "kafkajs";
import { IKafkaProducerService } from "./interface/kafka-producer.interface";
import { INotificationMessage } from "./interface/kafka-service.interface";
import { IKafkaMessage, IKafkaHeaders } from "./interface/kafka-types";

@Injectable()
export class KafkaProducerService implements IKafkaProducerService, OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(KafkaProducerService.name);
    private kafka: Kafka;
    private producer: Producer;
    private isConnected = false;

    constructor(private readonly configService: ConfigService) {
        this.kafka = new Kafka({
            clientId: this.configService.get<string>("KAFKA_CLIENT_ID", `notification-producer-${crypto.randomUUID()}`),
            brokers: this.configService.get<string>("KAFKA_BROKERS", "localhost:9092").split(",")
        });

        this.producer = this.kafka.producer({
            createPartitioner: Partitioners.LegacyPartitioner
        });
    }

    async onModuleInit(): Promise<void> {
        try {
            await this.producer.connect();
            this.isConnected = true;
        } catch (error) {
            this.logger.error("Failed to initialize Kafka Producer service", error.stack);
            throw error;
        }
    }

    async onModuleDestroy(): Promise<void> {
        await this.disconnect();
    }

    async sendNotification(notification: INotificationMessage): Promise<void> {
        if (!this.isConnected) {
            throw new Error("Kafka Producer is not connected");
        }

        const topic = `${notification.type}-notifications`;

        try {
            await this.producer.send({
                topic,
                messages: [
                    {
                        key: notification.id,
                        value: JSON.stringify(notification),
                        headers: {
                            priority: notification.priority,
                            userId: notification.userId
                        }
                    }
                ]
            });
        } catch (error) {
            this.logger.error(`Failed to send notification to topic: ${topic}`, {
                error: error.message,
                notificationId: notification.id,
                topic
            });
            throw error;
        }
    }

    async sendMessage(topic: string, message: IKafkaMessage, key?: string, headers?: IKafkaHeaders): Promise<void> {
        if (!this.isConnected) {
            throw new Error("Kafka Producer is not connected");
        }

        try {
            await this.producer.send({
                topic,
                messages: [
                    {
                        key: key || Date.now().toString(),
                        value: JSON.stringify(message),
                        headers
                    }
                ]
            });
        } catch (error) {
            this.logger.error(`Failed to send message to topic: ${topic}`, {
                error: error.message,
                topic,
                key
            });
            throw error;
        }
    }

    async disconnect(): Promise<void> {
        try {
            if (this.isConnected) {
                await this.producer.disconnect();
                this.isConnected = false;
            }
        } catch (error) {
            this.logger.error("Error disconnecting Kafka Producer", error.stack);
        }
    }
}
