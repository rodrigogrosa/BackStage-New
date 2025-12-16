import { EventParams, EventsService, SubTopicEventRouter } from '@backstage/plugin-events-node';
/**
 * Subscribes to the generic `azureDevOps` topic
 * and publishes the events under the more concrete sub-topic
 * depending on the `$.eventType` provided.
 *
 * @public
 */
export declare class AzureDevOpsEventRouter extends SubTopicEventRouter {
    constructor(options: {
        events: EventsService;
    });
    protected getSubscriberId(): string;
    protected determineSubTopic(params: EventParams): string | undefined;
}
