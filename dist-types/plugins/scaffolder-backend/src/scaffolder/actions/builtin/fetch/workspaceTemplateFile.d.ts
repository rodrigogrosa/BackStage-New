import { ScmIntegrations } from '@backstage/integration';
import { TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
/**
 * Templates variables into a single workspace file, placing the result into another location in the workspace.
 * @public
 */
export declare function createWorkspaceTemplateFileAction(options: {
    integrations: ScmIntegrations;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    sourcePath: string;
    targetPath: string;
    values?: Record<string, any> | undefined;
    cookiecutterCompat?: boolean | undefined;
    replace?: boolean | undefined;
}, {
    [x: string]: any;
}, "v2">;
