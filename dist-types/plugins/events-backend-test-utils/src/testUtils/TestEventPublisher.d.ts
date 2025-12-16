import { EventBroker, EventPublisher } from '@backstage/plugin-events-node';
/**
 * @public
 * @deprecated `EventPublisher` was replaced by `EventsService.publish`
 */
export declare class TestEventPublisher implements EventPublisher {
    #private;
    setEventBroker(eventBroker: EventBroker): Promise<void>;
    get eventBroker(): EventBroker | undefined;
}
