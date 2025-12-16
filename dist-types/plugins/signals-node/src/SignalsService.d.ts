import { SignalPayload } from './types';
import { JsonObject } from '@backstage/types';
/** @public */
export interface SignalsService {
    /**
     * Publishes a signal to user refs to specific topic
     * @param signal - Signal to publish
     */
    publish<TMessage extends JsonObject = JsonObject>(signal: SignalPayload<TMessage>): Promise<void>;
}
/**
 * @public
 * @deprecated Use `SignalsService` instead
 */
export interface SignalService extends SignalsService {
}
