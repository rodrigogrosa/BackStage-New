import { UrlReaderService } from '@backstage/backend-plugin-api';
import { ScmIntegrations } from '@backstage/integration';
/**
 * Downloads a single file and places it in the workspace.
 * @public
 */
export declare function createFetchPlainFileAction(options: {
    reader: UrlReaderService;
    integrations: ScmIntegrations;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    url: string;
    targetPath: string;
    token?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
