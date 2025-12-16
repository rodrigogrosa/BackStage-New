import { HumanDuration } from '@backstage/types';
import { Config } from './types';
export declare const propsOfHumanDuration: string[];
/**
 * Reads a duration from config.
 *
 * @public
 * @remarks
 *
 * The supported formats are:
 *
 * - A string in the format of '1d', '2 seconds' etc. as supported by the `ms`
 *   library.
 * - A standard ISO formatted duration string, e.g. 'P2DT6H' or 'PT1M'.
 * - An object with individual units (in plural) as keys, e.g. `{ days: 2, hours: 6 }`.
 *
 * The string forms are naturally only supported if the `options.key` argument
 * is passed, since a `Config` argument always represents an object by its
 * nature.
 *
 * This does not support optionality; if you want to support optional durations,
 * you need to first check the presence of the target with `config.has(...)` and
 * then call this function.
 *
 * @param config - A configuration object
 * @param key - If specified, read the duration from the given subkey under the
 *        config object
 * @returns A duration object
 */
export declare function readDurationFromConfig(config: Config, options?: {
    key?: string;
}): HumanDuration;
/**
 * Parses the object form of durations.
 */
export declare function parseObjectDuration(config: Config, options?: {
    key?: string;
}): HumanDuration;
/**
 * Parses friendly string durations like '1d', '2 seconds' etc using the ms
 * library.
 */
export declare function parseMsDuration(input: string): HumanDuration;
/**
 * Parses an ISO formatted duration string.
 *
 * Implementation taken from luxon's Duration.fromISO to not force that
 * dependency on everyone.
 */
export declare function parseIsoDuration(input: string): HumanDuration;
