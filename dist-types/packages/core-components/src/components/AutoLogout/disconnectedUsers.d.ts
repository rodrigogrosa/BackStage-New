import { IdentityApi } from '@backstage/core-plugin-api';
import { TimestampStore } from './timestampStore';
export declare const LAST_SEEN_ONLINE_STORAGE_KEY = "@backstage/autologout:lastSeenOnline";
export type UseLogoutDisconnectedUserEffectProps = {
    enableEffect: boolean;
    autologoutIsEnabled: boolean;
    idleTimeoutSeconds: number;
    lastSeenOnlineStore: TimestampStore;
    identityApi: IdentityApi;
};
export declare const useLogoutDisconnectedUserEffect: ({ enableEffect, autologoutIsEnabled, idleTimeoutSeconds, lastSeenOnlineStore, identityApi, }: UseLogoutDisconnectedUserEffectProps) => void;
