import { EventParams } from './EventParams';
import { EventSubscriber } from './EventSubscriber';
/**
 * Allows a decoupled and asynchronous communication between components.
 * Components can publish events for a given topic and
 * others can subscribe for future events for topics they are interested in.
 *
 * @public
 * @deprecated use `EventsService` instead
 */
export interface EventBroker {
    /**
     * Publishes an event for the topic.
     *
     * @param params - parameters for the to be published event.
     */
    publish(params: EventParams): Promise<void>;
    /**
     * Adds new subscribers for {@link EventSubscriber#supportsEventTopics | interested topics}.
     *
     * @param subscribers - interested in events of specified topics.
     */
    subscribe(...subscribers: Array<EventSubscriber | Array<EventSubscriber>>): void;
}
