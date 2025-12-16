import { EventEmitter } from 'events';
import { LoggerService } from '@backstage/backend-plugin-api';
import { InfinispanPutOptions } from '../../types';
/**
 * Interface defining the required methods for an Infinispan client.
 * @public
 */
export interface InfinispanClientCacheInterface {
    get(key: string): Promise<string | null | undefined>;
    put(key: string, value: string, options?: InfinispanPutOptions): Promise<any>;
    remove(key: string): Promise<boolean>;
    clear(): Promise<void>;
    disconnect(): Promise<void>;
    on?(event: 'error' | string, listener: (...args: any[]) => void): this;
    connect?(): Promise<any>;
    query?(query: string): Promise<any[] | null>;
    containsKey?(key: string): Promise<boolean>;
}
/**
 * Options for creating an InfinispanKeyvStore instance.
 */
export interface InfinispanKeyvStoreOptions {
    clientPromise: Promise<InfinispanClientCacheInterface>;
    logger: LoggerService;
    defaultTtl?: number;
}
/**
 * A Keyv store implementation that uses Infinispan as the backend.
 * This store implements the Keyv store interface and provides caching functionality
 * using Infinispan's distributed cache capabilities.
 */
export declare class InfinispanKeyvStore extends EventEmitter {
    private readonly clientPromise;
    private readonly logger;
    private readonly defaultTtl?;
    private resolvedClient;
    readonly namespace?: string;
    constructor(options: InfinispanKeyvStoreOptions);
    private getClient;
    get(key: string): Promise<string | undefined>;
    set(key: string, value: string, ttl?: number): Promise<void>;
    delete(key: string): Promise<boolean>;
    clear(): Promise<void>;
    disconnect(): Promise<void>;
}
