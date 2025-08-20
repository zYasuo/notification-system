export interface IKafkaAdminService {
    getConsumerLag(topic: string): Promise<number>;
    getTopicMetadata(topic: string): Promise<{ topics: import("kafkajs").ITopicMetadata[] }>;
    createTopic(topic: string, partitions?: number, replicationFactor?: number): Promise<void>;
    deleteTopic(topic: string): Promise<void>;
}
