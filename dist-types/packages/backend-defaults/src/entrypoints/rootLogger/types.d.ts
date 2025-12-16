import { JsonObject, JsonPrimitive } from '@backstage/types';
import { config as winstonConfig } from 'winston';
/**
 * @public
 */
export type WinstonLoggerLevelOverrideMatchers = {
    [key: string]: JsonPrimitive | JsonPrimitive[] | undefined;
};
/**
 * @public
 */
export type WinstonLoggerLevelOverride = {
    matchers: WinstonLoggerLevelOverrideMatchers;
    level: string;
};
export type RootLoggerConfig = {
    level?: string;
    meta?: JsonObject;
    overrides?: WinstonLoggerLevelOverride[];
};
export declare const winstonLevels: winstonConfig.NpmConfigSetLevels;
