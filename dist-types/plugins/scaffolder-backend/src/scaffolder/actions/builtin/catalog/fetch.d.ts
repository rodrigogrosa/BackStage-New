import { CatalogService } from '@backstage/plugin-catalog-node';
/**
 * Returns entity or entities from the catalog by entity reference(s).
 *
 * @public
 */
export declare function createFetchCatalogEntityAction(options: {
    catalog: CatalogService;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    entityRef?: string | undefined;
    entityRefs?: string[] | undefined;
    optional?: boolean | undefined;
    defaultKind?: string | undefined;
    defaultNamespace?: string | undefined;
}, {
    entity?: any;
    entities?: any[] | undefined;
}, "v2">;
