import { EventParams } from './EventParams';
import { EventRouter } from './EventRouter';
import { EventsService } from './EventsService';
/**
 * Subscribes to the provided (generic) topic
 * and publishes the events under the more concrete sub-topic
 * depending on the implemented logic for determining it.
 * Implementing classes might use information from `metadata`
 * and/or properties within the payload.
 *
 * @public
 */
export declare abstract class SubTopicEventRouter extends EventRouter {
    protected constructor(options: {
        events: EventsService;
        topic: string;
    });
    protected abstract determineSubTopic(params: EventParams): string | undefined;
    protected determineDestinationTopic(params: EventParams): string | undefined;
}
