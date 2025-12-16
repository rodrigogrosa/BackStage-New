import { EventBroker, EventParams, EventSubscriber } from '@backstage/plugin-events-node';
/**
 * @public
 * @deprecated use `TestEventsService` instead
 */
export declare class TestEventBroker implements EventBroker {
    readonly published: EventParams[];
    readonly subscribed: EventSubscriber[];
    publish(params: EventParams): Promise<void>;
    subscribe(...subscribers: Array<EventSubscriber | Array<EventSubscriber>>): void;
}
