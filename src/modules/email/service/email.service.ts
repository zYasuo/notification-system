import { Injectable, Logger } from "@nestjs/common";
import { INotificationMessage } from "../../kafka/services/interface/kafka-service.interface";
import { IEmailService } from "./interface/email-service.interface";
import { Resend } from "resend";
import { EMAIL_CONFIG } from "src/config";

@Injectable()
export class EmailService implements IEmailService {
    private readonly logger = new Logger(EmailService.name);
    private readonly emailConfig = EMAIL_CONFIG;
    private resend: Resend;

    constructor() {
        this.resend = new Resend(this.emailConfig.EMAIL_CONFIG_KEY);
    }

    private getWelcomeEmailTemplate(name: string, token: string): string {
        return `
            <h1>Welcome, ${name}!</h1>
            <p>Welcome to DL Platform!</p>
            <p>To verify your email, click the link below:</p>
            <a href="${this.emailConfig.EMAIL_FRONTEND_URL}/verify-email?token=${token}">Verify Email</a>
        `;
    }

    private getNotificationEmailTemplate(notification: INotificationMessage): string {
        return `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>${notification.title}</h2>
                <p>${notification.message}</p>
                ${notification.data?.additionalInfo ? `<p>${notification.data.additionalInfo}</p>` : ""}
                <hr>
                <p style="font-size: 12px; color: #666;">
                    Priority: ${notification.priority}<br>
                    Sent at: ${notification.createdAt.toLocaleString()}
                </p>
            </div>
        `;
    }

    async sendEmail(notification: INotificationMessage): Promise<void> {
        this.logger.log("Processing email notification from Kafka", {
            id: notification.id,
            userId: notification.userId,
            title: notification.title,
            priority: notification.priority
        });

        try {
            const userEmail = notification.data?.userEmail || notification.data?.email;

            if (!userEmail) {
                throw new Error("User email not found in notification data");
            }

            let subject: string;
            let html: string;

            switch (notification.data?.emailType) {
                case "welcome":
                    subject = "Welcome to DL Platform!";
                    html = this.getWelcomeEmailTemplate(notification.data.userName || "User", notification.data.token || "");
                    break;
                default:
                    subject = notification.title;
                    html = this.getNotificationEmailTemplate(notification);
                    break;
            }

            const result = await this.resend.emails.send({
                from: this.emailConfig.EMAIL_FROM || "noreply@dlplatform.com",
                to: userEmail,
                subject,
                html
            });

            this.logger.log("Email sent successfully via Kafka", {
                id: notification.id,
                userId: notification.userId,
                userEmail,
                result
            });
        } catch (error) {
            this.logger.error("Failed to send email notification from Kafka", {
                error: error.message,
                id: notification.id,
                userId: notification.userId
            });
            throw error;
        }
    }
}
