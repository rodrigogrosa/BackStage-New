import { LoggerService } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
import { Kafka } from 'kafkajs';
import { KafkaConsumerConfig } from './config';
/**
 * This class subscribes to Kafka topics and publishes events received to the registered subscriber.
 * The message payload will be used as the event payload and passed to the subscribers.
 */
export declare class KafkaConsumingEventPublisher {
    private readonly kafkaConsumer;
    private readonly consumerSubscribeTopics;
    private readonly backstageTopic;
    private readonly logger;
    static fromConfig(env: {
        kafkaClient: Kafka;
        config: KafkaConsumerConfig;
        events: EventsService;
        logger: LoggerService;
    }): KafkaConsumingEventPublisher;
    private readonly events;
    private constructor();
    start(): Promise<void>;
    shutdown(): Promise<void>;
    private convertHeadersToMetadata;
}
