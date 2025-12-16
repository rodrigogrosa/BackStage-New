import { Config } from '@backstage/config';
import { HelmetOptions } from 'helmet';
/**
 * Attempts to read Helmet options from the backend configuration object.
 *
 * @public
 * @param config - The backend configuration object.
 * @returns A Helmet options object, or undefined if no Helmet configuration is present.
 *
 * @example
 * ```ts
 * const helmetOptions = readHelmetOptions(config.getConfig('backend'));
 * ```
 */
export declare function readHelmetOptions(config?: Config): HelmetOptions;
type CspDirectives = Record<string, string[] | false> | undefined;
type ContentSecurityPolicyDirectives = Exclude<HelmetOptions['contentSecurityPolicy'], boolean | undefined>['directives'];
export declare function applyCspDirectives(directives: CspDirectives): ContentSecurityPolicyDirectives;
export {};
