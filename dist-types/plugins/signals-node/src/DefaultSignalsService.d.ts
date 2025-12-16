import { SignalPayload, SignalsServiceOptions } from './types';
import { SignalsService } from './SignalsService';
import { JsonObject } from '@backstage/types';
/** @public */
export declare class DefaultSignalsService implements SignalsService {
    private events;
    static create(options: SignalsServiceOptions): DefaultSignalsService;
    private constructor();
    /**
     * Publishes a signal to user refs to specific topic
     * @param signal - Signal to publish
     */
    publish<TMessage extends JsonObject = JsonObject>(signal: SignalPayload<TMessage>): Promise<void>;
}
/**
 * @public
 * @deprecated Use `DefaultSignalsService` instead
 */
export declare const DefaultSignalService: typeof DefaultSignalsService;
