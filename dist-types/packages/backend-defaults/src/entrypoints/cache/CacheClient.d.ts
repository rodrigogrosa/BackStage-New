import { CacheService, CacheServiceOptions, CacheServiceSetOptions } from '@backstage/backend-plugin-api';
import { JsonValue } from '@backstage/types';
import Keyv from 'keyv';
export type CacheClientFactory = (options: CacheServiceOptions) => Keyv;
/**
 * A basic, concrete implementation of the CacheService, suitable for almost
 * all uses in Backstage.
 */
export declare class DefaultCacheClient implements CacheService {
    #private;
    constructor(client: Keyv, clientFactory: CacheClientFactory, options: CacheServiceOptions);
    get<TValue extends JsonValue>(key: string): Promise<TValue | undefined>;
    set(key: string, value: JsonValue, opts?: CacheServiceSetOptions): Promise<void>;
    delete(key: string): Promise<void>;
    withOptions(options: CacheServiceOptions): CacheService;
    /**
     * Ensures keys are well-formed for any/all cache stores.
     */
    private getNormalizedKey;
}
