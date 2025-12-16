import { CatalogCollatorEntityTransformer } from './collators';
/**
 * Options for {@link catalogCollatorExtensionPoint}.
 *
 * @public
 */
export type CatalogCollatorExtensionPoint = {
    /**
     * Allows you to customize how entities are shaped into documents.
     */
    setEntityTransformer(transformer: CatalogCollatorEntityTransformer): void;
};
/**
 * Extension point for customizing how catalog entities are shaped into
 * documents for the search backend.
 *
 * @public
 */
export declare const catalogCollatorExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<CatalogCollatorExtensionPoint>;
/**
 * Search backend module for the Catalog index.
 *
 * @public
 */
export declare const searchModuleCatalogCollator: import("@backstage/backend-plugin-api").BackendFeature;
