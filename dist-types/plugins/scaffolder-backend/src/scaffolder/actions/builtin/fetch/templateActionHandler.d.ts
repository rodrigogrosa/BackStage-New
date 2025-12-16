import { ScmIntegrations } from '@backstage/integration';
import { ActionContext, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
export type TemplateActionInput = {
    targetPath?: string;
    values: any;
    templateFileExtension?: string | boolean;
    copyWithoutTemplating?: string[];
    cookiecutterCompat?: boolean;
    replace?: boolean;
    trimBlocks?: boolean;
    lstripBlocks?: boolean;
};
export declare function createTemplateActionHandler<I extends TemplateActionInput>(options: {
    ctx: ActionContext<I, any, any>;
    resolveTemplate: () => Promise<string>;
    integrations: ScmIntegrations;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
}): Promise<void>;
