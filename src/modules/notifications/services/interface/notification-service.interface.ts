import { ICreateNotificationDTO } from "../DTOs/create-notification.dto";

export interface INotificationService {
    createNotification(data: ICreateNotificationDTO): Promise<string>;
    getConsumerLag(topic: string): Promise<number>;
    getConsumerStats(): Promise<Record<string, number>>;
}
