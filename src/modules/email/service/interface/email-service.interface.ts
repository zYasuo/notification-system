import { INotificationMessage } from "src/modules/kafka/services/interface/kafka-service.interface";

export interface IEmailService {
    sendEmail(notification: INotificationMessage): Promise<void>;
}