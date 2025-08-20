import { INotificationMessage } from "./kafka-service.interface";

export interface IKafkaConsumerService {
    onMessage(callback: (message: INotificationMessage) => Promise<void>): Promise<void>;
    subscribeToTopic(topic: string, fromBeginning?: boolean): Promise<void>;
    disconnect(): Promise<void>;
    isRunning(): boolean;
}
