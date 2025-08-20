import { Inject, Injectable, OnModuleInit, Logger } from "@nestjs/common";
import type { INotificationMessage } from "../../kafka/services/interface/kafka-service.interface";
import { 
    IKAFKA_PRODUCER_SERVICE, 
    IKAFKA_CONSUMER_SERVICE, 
    IKAFKA_ADMIN_SERVICE 
} from "../../kafka/token/kafka.token";
import type { IKafkaProducerService } from "../../kafka/services/interface/kafka-producer.interface";
import type { IKafkaConsumerService } from "../../kafka/services/interface/kafka-consumer.interface";
import type { IKafkaAdminService } from "../../kafka/services/interface/kafka-admin.interface";
import { IEMAIL_SERVICE } from "../../email/tokens/email.token";
import type { IEmailService } from "../../email/service/interface/email-service.interface";
import { INotificationService } from "./interface/notification-service.interface";
import { ICreateNotificationDTO } from "./DTOs/create-notification.dto";

@Injectable()
export class NotificationsService implements INotificationService, OnModuleInit {
    private readonly logger = new Logger(NotificationsService.name);

    constructor(
        @Inject(IKAFKA_PRODUCER_SERVICE)
        private readonly kafkaProducer: IKafkaProducerService,
        @Inject(IKAFKA_CONSUMER_SERVICE)
        private readonly kafkaConsumer: IKafkaConsumerService,
        @Inject(IKAFKA_ADMIN_SERVICE)
        private readonly kafkaAdmin: IKafkaAdminService,
        @Inject(IEMAIL_SERVICE)
        private readonly emailService: IEmailService
    ) {}

    async onModuleInit(): Promise<void> {
        this.logger.log("Initializing notification consumers...");
        await this.initializeConsumers();
        this.logger.log("Notification consumers initialized successfully");
    }

    private async initializeConsumers(): Promise<void> {
        await this.kafkaConsumer.onMessage(async (notification: INotificationMessage) => {
            await this.processNotification(notification);
        });
    }

    async createNotification(data: ICreateNotificationDTO): Promise<string> {
        const notificationId = this.generateId();

        const notification: INotificationMessage = {
            id: notificationId,
            type: data.type,
            userId: data.userId,
            title: data.title,
            message: data.message,
            data: data.data,
            priority: data.priority || "normal",
            scheduledAt: data.scheduledAt,
            createdAt: new Date()
        };

        this.logger.log("Creating notification", {
            id: notificationId,
            type: data.type,
            userId: data.userId
        });

        await this.kafkaProducer.sendNotification(notification);

        return notificationId;
    }

    private async processNotification(notification: INotificationMessage): Promise<void> {
        try {
            this.logger.log("Processing notification", {
                id: notification.id,
                type: notification.type
            });

            switch (notification.type) {
                case "email":
                    await this.emailService.sendEmail(notification);
                    break;
                case "webhook":
                    await this.sendWebhook(notification);
                    break;
                default:
                    this.logger.warn("Unknown notification type", {
                        type: notification.type,
                        id: notification.id
                    });
            }

            this.logger.log("Notification processed successfully", {
                id: notification.id,
                type: notification.type
            });
        } catch (error) {
            this.logger.error("Error processing notification", {
                error: error.message,
                id: notification.id,
                type: notification.type
            });
        }
    }

    private async sendWebhook(notification: INotificationMessage): Promise<void> {
        this.logger.log("Sending webhook notification", {
            id: notification.id
        });

        if (notification.data?.webhookUrl) {
            this.logger.debug("Webhook URL found", {
                webhookUrl: notification.data.webhookUrl,
                id: notification.id
            });
        }
    }

    private generateId(): string {
        return `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    async getConsumerLag(topic: string): Promise<number> {
        return await this.kafkaAdmin.getConsumerLag(topic);
    }

    async getConsumerStats(): Promise<Record<string, number>> {
        const topics = ["email-notifications", "webhook-notifications"];
        const stats: Record<string, number> = {};

        for (const topic of topics) {
            stats[topic] = await this.getConsumerLag(topic);
        }

        this.logger.debug("Consumer stats retrieved", stats);
        return stats;
    }
}
