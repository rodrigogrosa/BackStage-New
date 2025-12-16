import { UrlReaderService } from '@backstage/backend-plugin-api';
import { ScmIntegrations } from '@backstage/integration';
export declare const ACTION_ID = "fetch:plain";
/**
 * Downloads content and places it in the workspace, or optionally
 * in a subdirectory specified by the 'targetPath' input option.
 * @public
 */
export declare function createFetchPlainAction(options: {
    reader: UrlReaderService;
    integrations: ScmIntegrations;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    url: string;
    targetPath?: string | undefined;
    token?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
