import { EntityFilterQuery } from '@backstage/catalog-client';
import { Entity } from '@backstage/catalog-model';
import { TechDocsCollatorDocumentTransformer, TechDocsCollatorEntityTransformer } from './collators';
/** @public */
export interface TechDocsCollatorEntityTransformerExtensionPoint {
    setTransformer(transformer: TechDocsCollatorEntityTransformer): void;
    setDocumentTransformer(transformer: TechDocsCollatorDocumentTransformer): void;
}
/**
 * Extension point used to customize the TechDocs collator entity transformer.
 *
 * @public
 */
export declare const techdocsCollatorEntityTransformerExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechDocsCollatorEntityTransformerExtensionPoint>;
/** @public */
export interface TechDocsCollatorEntityFilterExtensionPoint {
    setEntityFilterFunction(filterFunction: (entities: Entity[]) => Entity[]): void;
    setCustomCatalogApiFilters(apiFilters: EntityFilterQuery): void;
}
/**
 * Extension point used to filter the entities that the collator will use.
 *
 * @public
 */
export declare const techDocsCollatorEntityFilterExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechDocsCollatorEntityFilterExtensionPoint>;
/**
 * @public
 * Search backend module for the TechDocs index.
 */
declare const _default: import("@backstage/backend-plugin-api").BackendFeature;
export default _default;
