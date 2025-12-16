import { EventParams } from './EventParams';
/**
 * Allows a decoupled and asynchronous communication between components.
 * Components can publish events for a given topic and
 * others can subscribe for future events for topics they are interested in.
 *
 * @public
 */
export interface EventsService {
    /**
     * Publishes an event for the topic.
     *
     * @param params - parameters for the to be published event.
     */
    publish(params: EventParams): Promise<void>;
    /**
     * Subscribes to one or more topics, registering an event handler for them.
     *
     * @param options - event subscription options.
     */
    subscribe(options: EventsServiceSubscribeOptions): Promise<void>;
}
/**
 * @public
 */
export type EventsServiceSubscribeOptions = {
    /**
     * Subscriber ID that is scoped to the calling plugin. Subscribers with the same ID will have events distributed between them.
     */
    id: string;
    topics: string[];
    onEvent: EventsServiceEventHandler;
};
/**
 * @public
 */
export type EventsServiceEventHandler = (params: EventParams) => Promise<void>;
/**
 * @public
 */
export declare const EVENTS_NOTIFY_TIMEOUT_HEADER = "backstage-events-notify-timeout";
