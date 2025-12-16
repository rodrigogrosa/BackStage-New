import { EventParams, EventSubscriber } from '@backstage/plugin-events-node';
/**
 * @public
 * @deprecated `EventSubscriber` was replaced by `EventsService.subscribe`.
 */
export declare class TestEventSubscriber implements EventSubscriber {
    readonly name: string;
    readonly topics: string[];
    readonly receivedEvents: Record<string, EventParams[]>;
    constructor(name: string, topics: string[]);
    supportsEventTopics(): string[];
    onEvent(params: EventParams): Promise<void>;
}
