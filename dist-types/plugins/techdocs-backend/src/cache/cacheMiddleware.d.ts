import { Router } from 'express';
import { TechDocsCache } from './TechDocsCache';
import { LoggerService } from '@backstage/backend-plugin-api';
type CacheMiddlewareOptions = {
    cache: TechDocsCache;
    logger: LoggerService;
};
export declare const createCacheMiddleware: ({ cache, }: CacheMiddlewareOptions) => Router;
export {};
