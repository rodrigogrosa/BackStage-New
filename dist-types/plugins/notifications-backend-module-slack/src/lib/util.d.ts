import { NotificationPayload } from '@backstage/plugin-notifications-common';
import { ChatPostMessageArguments, KnownBlock } from '@slack/web-api';
export declare function toChatPostMessageArgs(options: {
    channel: string;
    payload: NotificationPayload;
    username?: string;
}): ChatPostMessageArguments;
export declare function toSlackBlockKit(payload: NotificationPayload): KnownBlock[];
export declare class ExpiryMap<K, V> extends Map<K, V> {
    #private;
    constructor(ttlMs: number);
    set(key: K, value: V): this;
    get(key: K): V | undefined;
    delete(key: K): boolean;
    clear(): void;
}
