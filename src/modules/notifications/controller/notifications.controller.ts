import { Controller, Post, Body, Get, UseGuards, HttpCode, HttpStatus, Inject } from "@nestjs/common";
import { JwtAuthGuard } from "../../../common/jwt/guards/jwt-auth.guard";
import { INOTIFICATIONS_SERVICE } from "../tokens/notifications.tokens";
import type { INotificationService } from "../services/interface/notification-service.interface";
import type { ICreateNotificationDTO } from "../services/DTOs/create-notification.dto";

@Controller("notifications")
@UseGuards(JwtAuthGuard)
export class NotificationsController {
    constructor(
        @Inject(INOTIFICATIONS_SERVICE)
        private readonly notificationsService: INotificationService
    ) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async createNotification(@Body() createNotificationDto: ICreateNotificationDTO): Promise<{ id: string; message: string }> {
        const notificationId = await this.notificationsService.createNotification(createNotificationDto);
        
        return {
            id: notificationId,
            message: "Notification created successfully"
        };
    }

    @Post("email")
    @HttpCode(HttpStatus.CREATED)
    async sendEmailNotification(@Body() dto: Omit<ICreateNotificationDTO, "type">): Promise<{ id: string; message: string }> {
        const notificationId = await this.notificationsService.createNotification({
            ...dto,
            type: "email"
        });
        
        return {
            id: notificationId,
            message: "Email notification created successfully"
        };
    }

    @Post("webhook")
    @HttpCode(HttpStatus.CREATED)
        async sendWebhookNotification(@Body() dto: Omit<ICreateNotificationDTO, "type">): Promise<{ id: string; message: string }> {
        const notificationId = await this.notificationsService.createNotification({
            ...dto,
            type: "webhook"
        });
        
        return {
            id: notificationId,
            message: "Webhook notification created successfully"
        };
    }

    @Get("stats")
    @HttpCode(HttpStatus.OK)
    async getConsumerStats(): Promise<Record<string, number>> {
        return await this.notificationsService.getConsumerStats();
    }
}
