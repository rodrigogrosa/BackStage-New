import { EventParams, EventsService, SubTopicEventRouter } from '@backstage/plugin-events-node';
/**
 * Subscribes to the generic `gerrit` topic
 * and publishes the events under the more concrete sub-topic
 * depending on the `$.type` field provided.
 *
 * @public
 */
export declare class GerritEventRouter extends SubTopicEventRouter {
    constructor(options: {
        events: EventsService;
    });
    protected getSubscriberId(): string;
    protected determineSubTopic(params: EventParams): string | undefined;
}
