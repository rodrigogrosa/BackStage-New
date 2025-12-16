import { CustomErrorBase } from '@backstage/errors';
import { Config } from '@backstage/config';
import { CacheService, LoggerService } from '@backstage/backend-plugin-api';
export declare class CacheInvalidationError extends CustomErrorBase {
}
export declare class TechDocsCache {
    protected readonly cache: CacheService;
    protected readonly logger: LoggerService;
    protected readonly readTimeout: number;
    private constructor();
    static fromConfig(config: Config, { cache, logger }: {
        cache: CacheService;
        logger: LoggerService;
    }): TechDocsCache;
    get(path: string): Promise<Buffer | undefined>;
    set(path: string, data: Buffer): Promise<void>;
    invalidate(path: string): Promise<void>;
    invalidateMultiple(paths: string[]): Promise<PromiseSettledResult<void>[]>;
}
