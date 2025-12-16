import { RemoteConfigSourceOptions } from '@backstage/config-loader';
/**
 * Access to static configuration.
 *
 * See {@link @backstage/code-plugin-api#RootConfigService}
 * and {@link https://backstage.io/docs/backend-system/core-services/root-config | the service docs}
 * for more information.
 *
 * @public
 */
export interface RootConfigFactoryOptions {
    /**
     * Process arguments to use instead of the default `process.argv()`.
     */
    argv?: string[];
    /**
     * Enables and sets options for remote configuration loading.
     */
    remote?: Pick<RemoteConfigSourceOptions, 'reloadInterval'>;
    watch?: boolean;
}
export declare const rootConfigServiceFactoryWithOptions: (options?: RootConfigFactoryOptions) => import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootConfigService, "root", "singleton">;
/**
 * @public
 */
export declare const rootConfigServiceFactory: ((options?: RootConfigFactoryOptions) => import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootConfigService, "root", "singleton">) & import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootConfigService, "root", "singleton">;
