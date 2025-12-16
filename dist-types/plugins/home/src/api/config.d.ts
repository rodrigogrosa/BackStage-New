import { Visit, VisitsApiQueryParams, Operators } from './VisitsApi';
import { Config } from '@backstage/config';
/**
 * Reads a single FilterBy config.
 *
 * @param config - The single config object
 *
 * @public
 */
export declare function readFilterConfig(config: Config): {
    field: keyof Visit;
    operator: Operators;
    value: string | number;
} | undefined;
/**
 * Reads a set of filter by configs.
 *
 * @param configs - All of the config objects
 *
 * @public
 */
export declare function createFilterByQueryParamFromConfig(configs: Config[]): VisitsApiQueryParams['filterBy'] | undefined;
