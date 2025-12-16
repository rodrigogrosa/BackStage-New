import { Remote } from '../models/Remote.model';
/**
 * Wraps the Response type to convey a type on the json call.
 *
 * @public
 */
export type TypedResponse<T> = Omit<Response, 'json'> & {
    json: () => Promise<T>;
};
/**
 * Options you can pass into a request for additional information.
 *
 * @public
 */
export interface RequestOptions {
    token?: string;
}
/**
 * @public
 */
export type GetRemotes = {};
/**
 * @public
 */
export declare class DefaultApiClient {
    private readonly discoveryApi;
    private readonly fetchApi;
    constructor(options: {
        discoveryApi: {
            getBaseUrl(pluginId: string): Promise<string>;
        };
        fetchApi?: {
            fetch: typeof fetch;
        };
    });
    /**
     * Get the Module Federation remote definitions.
     */
    getRemotes(request: GetRemotes, options?: RequestOptions): Promise<TypedResponse<Array<Remote>>>;
}
