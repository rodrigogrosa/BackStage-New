import { Config } from '@backstage/config';
import { DynamicPluginProvider, BackendDynamicPlugin, DynamicPlugin, FrontendDynamicPlugin } from './types';
import { ScannedPluginPackage } from '../scanner';
import { ModuleLoader } from '../loader';
import { BackendFeature, LoggerService } from '@backstage/backend-plugin-api';
/**
 * @public
 */
export interface DynamicPluginManagerOptions {
    config: Config;
    logger: LoggerService;
    preferAlpha?: boolean;
    moduleLoader?: ModuleLoader;
}
/**
 * @public
 */
export declare class DynamicPluginManager implements DynamicPluginProvider {
    static create(options: DynamicPluginManagerOptions): Promise<DynamicPluginManager>;
    private readonly _plugins;
    private _availablePackages;
    private readonly logger;
    private readonly packages;
    private readonly moduleLoader;
    private constructor();
    get availablePackages(): ScannedPluginPackage[];
    addBackendPlugin(plugin: BackendDynamicPlugin): void;
    private loadPlugins;
    private loadBackendPlugin;
    backendPlugins(options?: {
        includeFailed?: boolean;
    }): BackendDynamicPlugin[];
    frontendPlugins(options?: {
        includeFailed?: boolean;
    }): FrontendDynamicPlugin[];
    plugins(options?: {
        includeFailed?: boolean;
    }): DynamicPlugin[];
    getScannedPackage(plugin: DynamicPlugin): ScannedPluginPackage;
}
/**
 * @public
 */
export declare const dynamicPluginsServiceRef: import("@backstage/backend-plugin-api").ServiceRef<DynamicPluginProvider, "root", "singleton">;
/**
 * @public
 */
export interface DynamicPluginsFactoryOptions {
    moduleLoader?(logger: LoggerService): ModuleLoader | Promise<ModuleLoader>;
}
/**
 * @public
 * @deprecated Use {@link dynamicPluginsFeatureLoader} instead, which gathers all services and features required for dynamic plugins.
 */
export declare const dynamicPluginsServiceFactoryWithOptions: (options?: DynamicPluginsFactoryOptions) => import("@backstage/backend-plugin-api").ServiceFactory<DynamicPluginProvider, "root", "singleton">;
/**
 * @public
 * @deprecated Use {@link dynamicPluginsFeatureLoader} instead, which gathers all services and features required for dynamic plugins.
 */
export declare const dynamicPluginsServiceFactory: ((options?: DynamicPluginsFactoryOptions) => import("@backstage/backend-plugin-api").ServiceFactory<DynamicPluginProvider, "root", "singleton">) & import("@backstage/backend-plugin-api").ServiceFactory<DynamicPluginProvider, "root", "singleton">;
/**
 * @public
 * @deprecated Use {@link dynamicPluginsFeatureLoader} instead, which gathers all services and features required for dynamic plugins.
 */
export declare const dynamicPluginsFeatureDiscoveryLoader: BackendFeature;
