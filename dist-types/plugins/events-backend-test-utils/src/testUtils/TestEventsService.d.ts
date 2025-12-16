import { EventParams, EventsService, EventsServiceSubscribeOptions } from '@backstage/plugin-events-node';
/** @public */
export declare class TestEventsService implements EventsService {
    #private;
    publish(params: EventParams): Promise<void>;
    subscribe(options: EventsServiceSubscribeOptions): Promise<void>;
    get published(): EventParams[];
    get subscribed(): EventsServiceSubscribeOptions[];
    reset(): void;
}
