import { Options } from 'http-proxy-middleware';
/**
 * http-proxy-middleware proxy config interface.
 *
 * @alpha
 */
export interface ProxyConfig extends Options {
    allowedMethods?: string[];
    allowedHeaders?: string[];
    reviveRequestBody?: boolean;
    credentials?: 'require' | 'forward' | 'dangerously-allow-unauthenticated';
}
/**
 * Extension point interface for managing proxy endpoints.
 *
 * @alpha
 */
export interface ProxyEndpointsExtensionPoint {
    addProxyEndpoints(endpoints: Record<string, string | ProxyConfig>): void;
}
/**
 * Extension point for managing proxy endpoints.
 *
 * @alpha
 */
export declare const proxyEndpointsExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ProxyEndpointsExtensionPoint>;
