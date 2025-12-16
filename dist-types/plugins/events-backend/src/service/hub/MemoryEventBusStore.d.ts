import { EventParams } from '@backstage/plugin-events-node';
import { EventBusStore } from './types';
import { BackstageCredentials, BackstageServicePrincipal } from '@backstage/backend-plugin-api';
export declare class MemoryEventBusStore implements EventBusStore {
    #private;
    constructor(options?: {
        maxEvents?: number;
    });
    publish(options: {
        event: EventParams;
        notifiedSubscribers: string[];
        credentials: BackstageCredentials<BackstageServicePrincipal>;
    }): Promise<{
        eventId: string;
    } | undefined>;
    upsertSubscription(id: string, topics: string[]): Promise<void>;
    readSubscription(id: string): Promise<{
        events: EventParams[];
    }>;
    setupListener(subscriptionId: string, options: {
        signal: AbortSignal;
    }): Promise<{
        waitForUpdate(): Promise<{
            topic: string;
        }>;
    }>;
}
