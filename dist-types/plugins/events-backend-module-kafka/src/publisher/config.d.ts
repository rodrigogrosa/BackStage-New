import { Config } from '@backstage/config';
import { ConsumerConfig, ConsumerSubscribeTopics, KafkaConfig } from 'kafkajs';
export interface KafkaConsumerConfig {
    backstageTopic: string;
    consumerConfig: ConsumerConfig;
    consumerSubscribeTopics: ConsumerSubscribeTopics;
}
export interface KafkaEventSourceConfig {
    kafkaConfig: KafkaConfig;
    kafkaConsumerConfigs: KafkaConsumerConfig[];
}
export declare const readConfig: (config: Config) => KafkaEventSourceConfig | undefined;
