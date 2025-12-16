import { Config } from '@backstage/config';
import { JsonObject } from '@backstage/types';
export interface DefaultEnvironmentConfig {
    parameters?: Record<string, any>;
    secrets?: Record<string, string>;
}
export interface ResolvedDefaultEnvironment {
    parameters: JsonObject;
    secrets: Record<string, string>;
}
export declare function resolveDefaultEnvironment(config: Config): ResolvedDefaultEnvironment;
