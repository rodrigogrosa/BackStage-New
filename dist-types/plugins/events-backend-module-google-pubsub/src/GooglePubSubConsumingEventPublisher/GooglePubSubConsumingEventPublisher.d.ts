import { LoggerService, RootConfigService, RootLifecycleService } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
import { PubSub } from '@google-cloud/pubsub';
import { SubscriptionTask } from './types';
/**
 * Reads messages off of Google Pub/Sub subscriptions and forwards them into the
 * Backstage events system.
 */
export declare class GooglePubSubConsumingEventPublisher {
    #private;
    static create(options: {
        config: RootConfigService;
        logger: LoggerService;
        rootLifecycle: RootLifecycleService;
        events: EventsService;
    }): GooglePubSubConsumingEventPublisher;
    constructor(options: {
        logger: LoggerService;
        events: EventsService;
        tasks: SubscriptionTask[];
        pubSubFactory: (projectId: string) => PubSub;
    });
    start(): Promise<void>;
    stop(): Promise<void>;
}
