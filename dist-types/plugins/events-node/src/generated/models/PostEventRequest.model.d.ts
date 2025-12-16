import { Event } from '../models/Event.model';
export interface PostEventRequest {
    event: Event;
    /**
     * The IDs of subscriptions that have already received this event
     */
    notifiedSubscribers?: Array<string>;
}
