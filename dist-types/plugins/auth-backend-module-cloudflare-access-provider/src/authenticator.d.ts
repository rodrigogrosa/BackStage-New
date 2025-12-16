import { CacheService } from '@backstage/backend-plugin-api';
import { ProxyAuthenticator } from '@backstage/plugin-auth-node';
import { CloudflareAccessResult } from './types';
/**
 * Implements Cloudflare Access authentication.
 *
 * @public
 */
export declare function createCloudflareAccessAuthenticator(options?: {
    cache?: CacheService;
}): ProxyAuthenticator<unknown, CloudflareAccessResult, CloudflareAccessResult>;
