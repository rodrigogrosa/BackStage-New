import { AuthService, DiscoveryService, LifecycleService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { EventParams } from './EventParams';
import { EventsService, EventsServiceSubscribeOptions } from './EventsService';
/**
 * @public
 */
export type EventBusMode = 'never' | 'always' | 'auto';
/**
 * In-process event broker which will pass the event to all registered subscribers
 * interested in it.
 * Events will not be persisted in any form.
 * Events will not be passed to subscribers at other instances of the same cluster.
 *
 * @public
 */
export declare class DefaultEventsService implements EventsService {
    private readonly logger;
    private readonly localBus;
    private readonly mode;
    private constructor();
    static create(options: {
        logger: LoggerService;
        config?: RootConfigService;
        useEventBus?: EventBusMode;
    }): DefaultEventsService;
    /**
     * Returns a plugin-scoped context of the `EventService`
     * that ensures to prefix subscriber IDs with the plugin ID.
     *
     * @param pluginId - The plugin that the `EventService` should be created for.
     */
    forPlugin(pluginId: string, options?: {
        discovery: DiscoveryService;
        logger: LoggerService;
        auth: AuthService;
        lifecycle: LifecycleService;
    }): EventsService;
    publish(params: EventParams): Promise<void>;
    subscribe(options: EventsServiceSubscribeOptions): Promise<void>;
}
