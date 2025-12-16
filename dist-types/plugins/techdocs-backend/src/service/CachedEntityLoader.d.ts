import { AuthService, BackstageCredentials, CacheService } from '@backstage/backend-plugin-api';
import { CatalogApi } from '@backstage/catalog-client';
import { Entity, CompoundEntityRef } from '@backstage/catalog-model';
export type CachedEntityLoaderOptions = {
    auth: AuthService;
    catalog: CatalogApi;
    cache: CacheService;
};
export declare class CachedEntityLoader {
    private readonly auth;
    private readonly catalog;
    private readonly cache;
    private readonly readTimeout;
    constructor({ auth, catalog, cache }: CachedEntityLoaderOptions);
    load(credentials: BackstageCredentials, entityRef: CompoundEntityRef, token: string | undefined): Promise<Entity | undefined>;
    private getFromCache;
    private getCacheKey;
}
