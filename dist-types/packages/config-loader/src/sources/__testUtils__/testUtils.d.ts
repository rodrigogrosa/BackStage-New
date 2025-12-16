import { JsonObject } from '@backstage/types';
import { ConfigSource, ConfigSourceData } from '../types';
export declare function isResolved(promise: Promise<unknown>, { wait }?: {
    wait?: number | boolean;
}): Promise<boolean>;
export declare function readAll(source: ConfigSource, signal?: AbortSignal): Promise<ConfigSourceData[][]>;
export declare function readN(source: ConfigSource, n: number): Promise<ConfigSourceData[][]>;
export declare function simpleSource(data: JsonObject[], context?: string): ConfigSource;
