import { Config } from '@backstage/config';
import { IdentityApi } from '@backstage/core-plugin-api';
import { FetchMiddleware } from './types';
/**
 * A fetch middleware, which injects a Backstage token header when the user is
 * signed in.
 */
export declare class IdentityAuthInjectorFetchMiddleware implements FetchMiddleware {
    static create(options: {
        identityApi: IdentityApi;
        config?: Config;
        urlPrefixAllowlist?: string[];
        allowUrl?: (url: string) => boolean;
        header?: {
            name: string;
            value: (backstageToken: string) => string;
        };
    }): IdentityAuthInjectorFetchMiddleware;
    /**
     * Returns an array of plugin URL prefixes derived from the static `discovery`
     * configuration, to be used as `urlPrefixAllowlist` option of {@link create}.
     */
    static getDiscoveryUrlPrefixes(config: Config): string[];
    readonly identityApi: IdentityApi;
    readonly allowUrl: (url: string) => boolean;
    readonly headerName: string;
    readonly headerValue: (pluginId: string) => string;
    constructor(identityApi: IdentityApi, allowUrl: (url: string) => boolean, headerName: string, headerValue: (pluginId: string) => string);
    apply(next: typeof fetch): typeof fetch;
}
