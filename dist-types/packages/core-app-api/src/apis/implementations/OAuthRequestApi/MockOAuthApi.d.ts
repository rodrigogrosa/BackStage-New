import { OAuthRequestApi, OAuthRequesterOptions, PendingOAuthRequest } from '@backstage/core-plugin-api';
export default class MockOAuthApi implements OAuthRequestApi {
    private readonly real;
    private requests;
    constructor();
    createAuthRequester<T>(options: OAuthRequesterOptions<T>): import("@backstage/frontend-plugin-api").OAuthRequester<T>;
    authRequest$(): import("@backstage/types").Observable<PendingOAuthRequest[]>;
    triggerAll(): Promise<void[]>;
    rejectAll(): Promise<void>;
}
