import { LoggerService, RootConfigService, RootLifecycleService } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
import { PubSub } from '@google-cloud/pubsub';
import { SubscriptionTask } from './types';
/**
 * Reads messages off of the events system and forwards them into Google Pub/Sub
 * topics.
 */
export declare class EventConsumingGooglePubSubPublisher {
    #private;
    static create(options: {
        config: RootConfigService;
        logger: LoggerService;
        rootLifecycle: RootLifecycleService;
        events: EventsService;
    }): EventConsumingGooglePubSubPublisher;
    constructor(options: {
        logger: LoggerService;
        events: EventsService;
        tasks: SubscriptionTask[];
        pubSubFactory: (projectId: string) => PubSub;
    });
    start(): Promise<void>;
    stop(): Promise<void>;
}
