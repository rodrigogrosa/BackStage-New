import { RequestHandler } from 'http-proxy-middleware';
import { HttpRouterService, LoggerService } from '@backstage/backend-plugin-api';
import { ProxyConfig } from '@backstage/plugin-proxy-node/alpha';
export declare function buildMiddleware(pathPrefix: string, logger: LoggerService, route: string, config: string | ProxyConfig, httpRouterService: HttpRouterService, reviveConsumedRequestBodies?: boolean): RequestHandler;
