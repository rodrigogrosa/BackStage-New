import { Config } from '@backstage/config';
import { TokenSet, Strategy as OidcStrategy, BaseClient } from 'openid-client';
/** @public */
export declare class PinnipedStrategyCache {
    private readonly callbackUrl;
    private readonly config;
    private strategyPromise;
    private cachedPromise?;
    private cachedPromiseExpiry?;
    constructor(callbackUrl: string, config: Config);
    getStrategy(): Promise<{
        providerStrategy: OidcStrategy<{
            tokenset: TokenSet;
        }, BaseClient>;
        client: BaseClient;
    }>;
    private buildStrategy;
}
/** @public */
export declare const pinnipedAuthenticator: import("@backstage/plugin-auth-node").OAuthAuthenticator<PinnipedStrategyCache, unknown>;
