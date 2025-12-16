/**
 * A loader that discovers backend features from the current package.json and its dependencies.
 *
 * @public
 *
 * @example
 * Using the `discoveryFeatureLoader` loader in a backend instance:
 * ```ts
 * //...
 * import { createBackend } from '@backstage/backend-defaults';
 * import { discoveryFeatureLoader } from '@backstage/backend-defaults';
 *
 * const backend = createBackend();
 * backend.add(discoveryFeatureLoader);
 * //...
 * backend.start();
 * ```
 */
export declare const discoveryFeatureLoader: import("@backstage/backend-plugin-api").BackendFeature;
