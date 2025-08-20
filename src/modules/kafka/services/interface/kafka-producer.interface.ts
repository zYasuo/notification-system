import { INotificationMessage } from "./kafka-service.interface";
import { IKafkaMessage, IKafkaHeaders } from "./kafka-types";

export interface IKafkaProducerService {
    sendNotification(notification: INotificationMessage): Promise<void>;
    sendMessage(topic: string, message: IKafkaMessage, key?: string, headers?: IKafkaHeaders): Promise<void>;
    disconnect(): Promise<void>;
}
