import { EventParams } from '@backstage/plugin-events-node';
import { EventBusStore } from './types';
import { BackstageCredentials, BackstageServicePrincipal, DatabaseService, LifecycleService, LoggerService, SchedulerService } from '@backstage/backend-plugin-api';
import { HumanDuration } from '@backstage/types';
export declare class DatabaseEventBusStore implements EventBusStore {
    #private;
    static create(options: {
        database: DatabaseService;
        logger: LoggerService;
        scheduler: SchedulerService;
        lifecycle: LifecycleService;
        window?: {
            /** Events within this range will never be deleted */
            minAge?: HumanDuration;
            /** Events outside of this age will always be deleted */
            maxAge?: HumanDuration;
            /** Events outside of this count will be deleted if they are outside the minAge window */
            maxCount?: number;
        };
    }): Promise<DatabaseEventBusStore>;
    private constructor();
    publish(options: {
        event: EventParams;
        notifiedSubscribers?: string[];
        credentials: BackstageCredentials<BackstageServicePrincipal>;
    }): Promise<{
        eventId: string;
    } | undefined>;
    upsertSubscription(id: string, topics: string[], credentials: BackstageCredentials<BackstageServicePrincipal>): Promise<void>;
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
