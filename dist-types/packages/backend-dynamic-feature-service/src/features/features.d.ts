import type { Config } from '@backstage/config';
import { DynamicPluginsFactoryOptions } from '../manager';
import { DynamicPluginsRootLoggerFactoryOptions, DynamicPluginsSchemasOptions } from '../schemas';
/**
 * @public
 */
export type DynamicPluginsFeatureLoaderOptions = DynamicPluginsFactoryOptions & DynamicPluginsSchemasOptions & {
    logger?: (config?: Config) => DynamicPluginsRootLoggerFactoryOptions;
};
/**
 * A backend feature loader that fully enable backend dynamic plugins.
 * More precisely it:
 * - adds the dynamic plugins root service (typically depended upon by plugins),
 * - adds additional required features to allow supporting dynamic plugins config schemas
 *   in the frontend application and the backend root logger,
 * - uses the dynamic plugins service to discover and expose dynamic plugins as features.
 *
 * @public
 *
 * @example
 * Using the `dynamicPluginsFeatureLoader` loader in a backend instance:
 * ```ts
 * //...
 * import { createBackend } from '@backstage/backend-defaults';
 * import { dynamicPluginsFeatureLoader } from '@backstage/backend-dynamic-feature-service';
 *
 * const backend = createBackend();
 * backend.add(dynamicPluginsFeatureLoader);
 * //...
 * backend.start();
 * ```
 *
 * @example
 * Passing options to the `dynamicPluginsFeatureLoader` loader in a backend instance:
 * ```ts
 * //...
 * import { createBackend } from '@backstage/backend-defaults';
 * import { dynamicPluginsFeatureLoader } from '@backstage/backend-dynamic-feature-service';
 * import { myCustomModuleLoader } from './myCustomModuleLoader';
 * import { myCustomSchemaLocator } from './myCustomSchemaLocator';
 * import { myConfiguredLoggerOptions } from './myConfiguredLoggerOptions';
 *
 * const backend = createBackend();
 * backend.add(dynamicPluginsFeatureLoader({
 *   moduleLoader: myCustomModuleLoader,
 *   schemaLocator: myCustomSchemaLocator,
 *   logger: (config) => myConfiguredLoggerOptions(config),
 * }));
 * //...
 * backend.start();
 * ```
 */
export declare const dynamicPluginsFeatureLoader: ((options?: DynamicPluginsFeatureLoaderOptions) => import("@backstage/backend-plugin-api").BackendFeature) & import("@backstage/backend-plugin-api").BackendFeature;
