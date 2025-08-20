export interface IKafkaMessage {
    [key: string]: unknown;
}

export interface ITopicConfig {
    topic: string;
    numPartitions: number;
    replicationFactor: number;
}

export interface IKafkaHeaders {
    [key: string]: string;
}
