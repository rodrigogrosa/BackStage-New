import { ScmIntegrations } from '@backstage/integration';
import { ActionContext, TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
export type TemplateFileActionInput = {
    targetPath: string;
    values: any;
    cookiecutterCompat?: boolean;
    replace?: boolean;
    trimBlocks?: boolean;
    lstripBlocks?: boolean;
};
export declare function createTemplateFileActionHandler<I extends TemplateFileActionInput = TemplateFileActionInput>(options: {
    ctx: ActionContext<I, any, any>;
    resolveTemplateFile: () => Promise<string>;
    integrations: ScmIntegrations;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
}): Promise<void>;
