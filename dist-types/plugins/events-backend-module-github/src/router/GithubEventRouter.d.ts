import { EventParams, EventsService, SubTopicEventRouter } from '@backstage/plugin-events-node';
/**
 * Subscribes to the generic `github` topic
 * and publishes the events under the more concrete sub-topic
 * depending on the `x-github-event` provided.
 *
 * @public
 */
export declare class GithubEventRouter extends SubTopicEventRouter {
    constructor(options: {
        events: EventsService;
    });
    protected getSubscriberId(): string;
    protected determineSubTopic(params: EventParams): string | undefined;
}
