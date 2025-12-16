import { EventsService } from '@backstage/plugin-events-node';
import { JsonObject } from '@backstage/types';
/**
 * @public
 */
export type SignalsServiceOptions = {
    events: EventsService;
};
/** @public */
export type SignalPayload<TMessage extends JsonObject = JsonObject> = {
    recipients: {
        type: 'user';
        entityRef: string | string[];
    } | {
        type: 'broadcast';
    };
    channel: string;
    message: TMessage;
};
