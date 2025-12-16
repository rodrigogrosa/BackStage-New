import { Config } from '@backstage/config';
export type AllowBootFailurePredicate = (pluginId: string, moduleId?: string) => boolean;
/**
 * Creates a predicate function that determines whether a boot failure should be
 * allowed for a given plugin or module based on configuration.
 *
 * @param config - The configuration object to read boot failure settings from
 * @returns A predicate function that accepts a pluginId and optional moduleId,
 *          and returns true if boot failures should be allowed, false otherwise.
 */
export declare function createAllowBootFailurePredicate(config?: Config): AllowBootFailurePredicate;
