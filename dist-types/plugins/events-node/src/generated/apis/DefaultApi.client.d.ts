import { GetSubscriptionEvents200Response } from '../models/GetSubscriptionEvents200Response.model';
import { PostEventRequest } from '../models/PostEventRequest.model';
import { PutSubscriptionRequest } from '../models/PutSubscriptionRequest.model';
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
 * no description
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
     * Get new events for the provided subscription
     * @param subscriptionId
     */
    getSubscriptionEvents(request: {
        path: {
            subscriptionId: string;
        };
    }, options?: RequestOptions): Promise<TypedResponse<void | GetSubscriptionEvents200Response>>;
    /**
     * Publish a new event
     * @param postEventRequest
     */
    postEvent(request: {
        body: PostEventRequest;
    }, options?: RequestOptions): Promise<TypedResponse<void>>;
    /**
     * Ensures that the subscription exists with the provided configuration
     * @param subscriptionId
     * @param putSubscriptionRequest
     */
    putSubscription(request: {
        path: {
            subscriptionId: string;
        };
        body: PutSubscriptionRequest;
    }, options?: RequestOptions): Promise<TypedResponse<void>>;
}
