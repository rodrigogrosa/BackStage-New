import { AppTree, ExtensionFactoryMiddleware, FrontendFeature } from '@backstage/frontend-plugin-api';
import { ApiHolder, ConfigApi } from '@backstage/core-plugin-api';
import { CreateAppRouteBinder } from '../routing';
import { FrontendPluginInfoResolver } from './createPluginInfoAttacher';
import { AppError } from './createErrorCollector';
/**
 * Options for {@link createSpecializedApp}.
 *
 * @public
 */
export type CreateSpecializedAppOptions = {
    /**
     * The list of features to load.
     */
    features?: FrontendFeature[];
    /**
     * The config API implementation to use. For most normal apps, this should be
     * specified.
     *
     * If none is given, a new _empty_ config will be used during startup. In
     * later stages of the app lifecycle, the config API in the API holder will be
     * used.
     */
    config?: ConfigApi;
    /**
     * Allows for the binding of plugins' external route refs within the app.
     */
    bindRoutes?(context: {
        bind: CreateAppRouteBinder;
    }): void;
    /**
     * Advanced, more rarely used options.
     */
    advanced?: {
        /**
         * A replacement API holder implementation to use.
         *
         * By default, a new API holder will be constructed automatically based on
         * the other inputs. If you pass in a custom one here, none of that
         * automation will take place - so you will have to take care to supply all
         * those APIs yourself.
         */
        apis?: ApiHolder;
        /**
         * If set to true, the system will silently accept and move on if
         * encountering config for extensions that do not exist. The default is to
         * reject such config to help catch simple mistakes.
         *
         * This flag can be useful in some scenarios where you have a dynamic set of
         * extensions enabled at different times, but also increases the risk of
         * accidentally missing e.g. simple typos in your config.
         */
        allowUnknownExtensionConfig?: boolean;
        /**
         * Applies one or more middleware on every extension, as they are added to
         * the application.
         *
         * This is an advanced use case for modifying extension data on the fly as
         * it gets emitted by extensions being instantiated.
         */
        extensionFactoryMiddleware?: ExtensionFactoryMiddleware | ExtensionFactoryMiddleware[];
        /**
         * Allows for customizing how plugin info is retrieved.
         */
        pluginInfoResolver?: FrontendPluginInfoResolver;
    };
};
/**
 * Creates an empty app without any default features. This is a low-level API is
 * intended for use in tests or specialized setups. Typically you want to use
 * `createApp` from `@backstage/frontend-defaults` instead.
 *
 * @public
 */
export declare function createSpecializedApp(options?: CreateSpecializedAppOptions): {
    apis: ApiHolder;
    tree: AppTree;
    errors?: AppError[];
};
