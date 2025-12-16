import { RootConfigService, LifecycleService } from '@backstage/backend-plugin-api';
import { RequestHandler } from 'express';
export declare const DEFAULT_TIMEOUT: {
    seconds: number;
};
/**
 * Options for {@link createLifecycleMiddleware}.
 * @public
 */
export interface LifecycleMiddlewareOptions {
    config: RootConfigService;
    lifecycle: LifecycleService;
}
/**
 * Creates a middleware that pauses requests until the service has started.
 *
 * @remarks
 *
 * Requests that arrive before the service has started will be paused until startup is complete.
 * If the service does not start within the provided timeout, the request will be rejected with a
 * {@link @backstage/errors#ServiceUnavailableError}.
 *
 * If the service is shutting down, all requests will be rejected with a
 * {@link @backstage/errors#ServiceUnavailableError}.
 *
 * @public
 */
export declare function createLifecycleMiddleware(options: LifecycleMiddlewareOptions): RequestHandler;
