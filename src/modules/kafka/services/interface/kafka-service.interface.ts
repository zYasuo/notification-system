
export interface INotificationMessage {
    id: string;
    type: "email" | "webhook";
    userId: string;
    title: string;
    message: string;
    data?: Record<string, any>;
    priority: "low" | "normal" | "high";
    scheduledAt?: Date;
    createdAt: Date;
}