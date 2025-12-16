import { LifecycleService, LoggerService, RootConfigService } from '@backstage/backend-plugin-api';
import { Express, RequestHandler } from 'express';
import type { Server } from 'node:http';
import { MiddlewareFactory } from './http';
/**
 * @public
 */
export interface RootHttpRouterConfigureContext {
    app: Express;
    server: Server;
    middleware: MiddlewareFactory;
    routes: RequestHandler;
    config: RootConfigService;
    logger: LoggerService;
    lifecycle: LifecycleService;
    healthRouter: RequestHandler;
    applyDefaults: () => void;
}
/**
 * HTTP route registration for root services.
 *
 * See {@link @backstage/code-plugin-api#RootHttpRouterService}
 * and {@link https://backstage.io/docs/backend-system/core-services/root-http-router | the service docs}
 * for more information.
 *
 * @public
 */
export type RootHttpRouterFactoryOptions = {
    /**
     * The path to forward all unmatched requests to. Defaults to '/api/app' if
     * not given. Disables index path behavior if false is given.
     */
    indexPath?: string | false;
    configure?(context: RootHttpRouterConfigureContext): void;
};
/** @public */
export declare const rootHttpRouterServiceFactory: ((options?: RootHttpRouterFactoryOptions) => import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootHttpRouterService, "root", "singleton">) & import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootHttpRouterService, "root", "singleton">;
