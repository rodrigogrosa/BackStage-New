import { Config } from '@backstage/config';
import { HttpServerOptions } from './types';
/**
 * Reads {@link HttpServerOptions} from a {@link @backstage/config#Config} object.
 *
 * @public
 * @remarks
 *
 * The provided configuration object should contain the `listen` and
 * additional keys directly.
 *
 * @example
 * ```ts
 * const opts = readHttpServerOptions(config.getConfig('backend'));
 * ```
 */
export declare function readHttpServerOptions(config?: Config): HttpServerOptions;
