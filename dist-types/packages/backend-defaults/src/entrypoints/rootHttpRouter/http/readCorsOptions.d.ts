import { Config } from '@backstage/config';
import { CorsOptions } from 'cors';
/**
 * Attempts to read a CORS options object from the backend configuration object.
 *
 * @public
 * @param config - The backend configuration object.
 * @returns A CORS options object, or undefined if no cors configuration is present.
 *
 * @example
 * ```ts
 * const corsOptions = readCorsOptions(config.getConfig('backend'));
 * ```
 */
export declare function readCorsOptions(config?: Config): CorsOptions;
