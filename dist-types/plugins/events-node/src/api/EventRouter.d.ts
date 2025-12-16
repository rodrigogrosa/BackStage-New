import { EventParams } from './EventParams';
import { EventsService } from './EventsService';
/**
 * Subscribes to a topic and - depending on a set of conditions -
 * republishes the event to another topic.
 *
 * @see {@link https://www.enterpriseintegrationpatterns.com/MessageRouter.html | Message Router pattern}.
 * @public
 */
export declare abstract class EventRouter {
    private readonly events;
    private readonly topics;
    private subscribed;
    protected constructor(options: {
        events: EventsService;
        topics: string[];
    });
    protected abstract getSubscriberId(): string;
    protected abstract determineDestinationTopic(params: EventParams): string | undefined;
    /**
     * Subscribes itself to the topic(s),
     * after which events potentially can be received
     * and processed by {@link EventRouter.onEvent}.
     */
    subscribe(): Promise<void>;
    onEvent(params: EventParams): Promise<void>;
}
