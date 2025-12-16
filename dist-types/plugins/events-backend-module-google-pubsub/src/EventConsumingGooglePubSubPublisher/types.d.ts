import { EventParams } from '@backstage/plugin-events-node';
/**
 * A configured subscription task.
 */
export interface SubscriptionTask {
    id: string;
    sourceTopics: string[];
    targetTopicPattern: string;
    mapToTopic: (event: EventParams) => {
        project: string;
        topic: string;
    } | undefined;
    mapToAttributes: (event: EventParams) => Record<string, string>;
}
