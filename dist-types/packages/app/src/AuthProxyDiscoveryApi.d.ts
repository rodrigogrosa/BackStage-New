import { Config } from '@backstage/config';
import { DiscoveryApi } from '@backstage/core-plugin-api';
export declare class AuthProxyDiscoveryApi implements DiscoveryApi {
    private urlPatternDiscovery;
    private readonly isAuthProxyingEnabled?;
    private readonly authProxyUrl?;
    constructor(baseUrl: string, isAuthProxyingEnabled?: boolean, authProxyUrl?: string);
    getBaseUrl(pluginId: string): Promise<string>;
    static fromConfig(config: Config): AuthProxyDiscoveryApi;
}
