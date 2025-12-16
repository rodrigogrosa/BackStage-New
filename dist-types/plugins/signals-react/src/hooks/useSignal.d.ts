import { JsonObject } from '@backstage/types';
/** @public */
export declare const useSignal: <TMessage extends JsonObject = JsonObject>(channel: string) => {
    lastSignal: TMessage | null;
    isSignalsAvailable: boolean;
};
