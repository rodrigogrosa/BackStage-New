import { EventParams, EventsService, EventsServiceSubscribeOptions } from '@backstage/plugin-events-node';
export declare class MockEventsService implements EventsService {
    #private;
    constructor();
    publish(params: EventParams): Promise<void>;
    subscribe(options: EventsServiceSubscribeOptions): Promise<void>;
}
