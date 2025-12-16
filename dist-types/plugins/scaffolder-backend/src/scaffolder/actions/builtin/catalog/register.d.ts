import { ScmIntegrations } from '@backstage/integration';
import { CatalogService } from '@backstage/plugin-catalog-node';
/**
 * Registers entities from a catalog descriptor file in the workspace into the software catalog.
 * @public
 */
export declare function createCatalogRegisterAction(options: {
    catalog: CatalogService;
    integrations: ScmIntegrations;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    catalogInfoUrl: string;
    optional?: boolean | undefined;
} | {
    catalogInfoUrl: string;
    optional?: boolean | undefined;
    catalogInfoPath?: string | undefined;
} | {
    repoContentsUrl: string;
    optional?: boolean | undefined;
} | {
    repoContentsUrl: string;
    optional?: boolean | undefined;
    catalogInfoPath?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
