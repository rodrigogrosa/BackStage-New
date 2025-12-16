import { EventParams, EventsService, SubTopicEventRouter } from '@backstage/plugin-events-node';
/**
 * Subscribes to the generic `gitlab` topic
 * and publishes the events under the more concrete sub-topic
 * depending on the `$.event_name` field provided.
 *
 * @public
 */
export declare class GitlabEventRouter extends SubTopicEventRouter {
    constructor(options: {
        events: EventsService;
    });
    protected getSubscriberId(): string;
    protected determineSubTopic(params: EventParams): string | undefined;
}
