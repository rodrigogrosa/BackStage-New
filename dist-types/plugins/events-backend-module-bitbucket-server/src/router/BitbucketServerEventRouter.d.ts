import { EventParams, EventsService, SubTopicEventRouter } from '@backstage/plugin-events-node';
/**
 * Subscribes to the generic `bitbucketServer` topic
 * and publishes the events under the more concrete sub-topic
 * depending on the `x-event-key` provided.
 *
 * @public
 */
export declare class BitbucketServerEventRouter extends SubTopicEventRouter {
    constructor(options: {
        events: EventsService;
    });
    protected getSubscriberId(): string;
    protected determineSubTopic(params: EventParams): string | undefined;
}
