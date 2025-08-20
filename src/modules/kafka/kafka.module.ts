import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { KafkaProducerService } from "./services/kafka-producer.service";
import { KafkaConsumerService } from "./services/kafka-consumer.service";
import { KafkaAdminService } from "./services/kafka-admin.service";
import { 
    IKAFKA_PRODUCER_SERVICE, 
    IKAFKA_CONSUMER_SERVICE, 
    IKAFKA_ADMIN_SERVICE 
} from "./token/kafka.token";

@Module({
    imports: [ConfigModule],
    providers: [
        {
            provide: IKAFKA_PRODUCER_SERVICE,
            useClass: KafkaProducerService
        },
        {
            provide: IKAFKA_CONSUMER_SERVICE,
            useClass: KafkaConsumerService
        },
        {
            provide: IKAFKA_ADMIN_SERVICE,
            useClass: KafkaAdminService
        }
    ],
    exports: [IKAFKA_PRODUCER_SERVICE, IKAFKA_CONSUMER_SERVICE, IKAFKA_ADMIN_SERVICE]
})
export class KafkaModule {}
