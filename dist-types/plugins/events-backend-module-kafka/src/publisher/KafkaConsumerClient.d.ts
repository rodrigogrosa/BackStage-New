import { LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { EventsService } from '@backstage/plugin-events-node';
/**
 * KafkaConsumerClient
 *
 * This class creates the Kafka client that will be used to create the KafkaConsumingEventPublisher
 */
export declare class KafkaConsumerClient {
    private readonly kafka;
    private readonly consumers;
    static fromConfig(options: {
        config: Config;
        events: EventsService;
        logger: LoggerService;
    }): KafkaConsumerClient | undefined;
    private constructor();
    start(): Promise<void>;
    shutdown(): Promise<void>;
}
