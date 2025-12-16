import { CustomErrorBase } from '@backstage/errors';
import { BackendStartupResult } from './types';
/**
 * Error thrown when backend startup fails.
 * Includes detailed startup results for all plugins and modules.
 *
 * @public
 */
export declare class BackendStartupError extends CustomErrorBase {
    #private;
    name: "BackendStartupError";
    constructor(startupResult: BackendStartupResult);
    get result(): BackendStartupResult;
}
