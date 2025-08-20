import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Kafka } from "kafkajs";
import { IKafkaAdminService } from "./interface/kafka-admin.interface";

@Injectable()
export class KafkaAdminService implements IKafkaAdminService {
    private readonly logger = new Logger(KafkaAdminService.name);
    private kafka: Kafka;

    constructor(private readonly configService: ConfigService) {
        this.kafka = new Kafka({
            clientId: this.configService.get<string>("KAFKA_CLIENT_ID", `notification-admin-${crypto.randomUUID()}`),
            brokers: this.configService.get<string>("KAFKA_BROKERS", "localhost:9092").split(",")
        });
    }

    async getConsumerLag(topic: string): Promise<number> {
        const admin = this.kafka.admin();

        try {
            await admin.connect();

            const offsets = await admin.fetchTopicOffsets(topic);
            const consumerOffsets = await admin.fetchOffsets({
                groupId: this.configService.get<string>("KAFKA_GROUP_ID", "notification-consumers"),
                topics: [topic]
            });

            let totalLag = 0;
            for (const partition of offsets) {
                const consumerOffset = consumerOffsets.find(
                    (co) => co.topic === topic && co.partitions.some((p) => p.partition === partition.partition)
                );

                if (consumerOffset) {
                    const partitionOffset = consumerOffset.partitions.find((p) => p.partition === partition.partition);
                    if (partitionOffset) {
                        totalLag += Number(partition.offset) - Number(partitionOffset.offset);
                    }
                }
            }

            return totalLag;
        } catch (error) {
            this.logger.error(`Failed to get consumer lag for topic: ${topic}`, error.stack);
            throw error;
        } finally {
            await admin.disconnect();
        }
    }

    async getTopicMetadata(topic: string): Promise<{ topics: import("kafkajs").ITopicMetadata[] }> {
        const admin = this.kafka.admin();

        try {
            await admin.connect();
            const metadata = await admin.fetchTopicMetadata({ topics: [topic] });
            return metadata;
        } catch (error) {
            this.logger.error(`Failed to get topic metadata for topic: ${topic}`, error.stack);
            throw error;
        } finally {
            await admin.disconnect();
        }
    }

    async createTopic(topic: string, partitions: number = 1, replicationFactor: number = 1): Promise<void> {
        const admin = this.kafka.admin();

        try {
            await admin.connect();

            await admin.createTopics({
                topics: [
                    {
                        topic,
                        numPartitions: partitions,
                        replicationFactor
                    }
                ]
            });
        } catch (error) {
            this.logger.error(`Failed to create topic: ${topic}`, error.stack);
            throw error;
        } finally {
            await admin.disconnect();
        }
    }

    async deleteTopic(topic: string): Promise<void> {
        const admin = this.kafka.admin();

        try {
            await admin.connect();

            await admin.deleteTopics({
                topics: [topic]
            });
        } catch (error) {
            this.logger.error(`Failed to delete topic: ${topic}`, error.stack);
            throw error;
        } finally {
            await admin.disconnect();
        }
    }
}
