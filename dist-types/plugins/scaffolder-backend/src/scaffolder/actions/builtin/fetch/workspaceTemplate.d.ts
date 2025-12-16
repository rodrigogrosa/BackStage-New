import { ScmIntegrations } from '@backstage/integration';
import { TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
/**
 * Templates variables into file and directory names and content of 'sourcePath' in the action context workspace.
 * Then places the result into a subdirectory of the workspace specified by the 'targetPath' input option.
 *
 * @public
 */
export declare function createWorkspaceTemplateAction(options: {
    integrations: ScmIntegrations;
    additionalTemplateFilters?: Record<string, TemplateFilter>;
    additionalTemplateGlobals?: Record<string, TemplateGlobal>;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    sourcePath: string;
    targetPath: string;
    copyWithoutTemplating: string[];
    values?: Record<string, any> | undefined;
    cookiecutterCompat?: boolean | undefined;
    templateFileExtension?: string | boolean | undefined;
    replace?: boolean | undefined;
}, {
    [x: string]: any;
}, "v2">;
