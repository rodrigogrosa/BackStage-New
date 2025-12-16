import { Config } from '@backstage/config';
import { ScmIntegrations } from '@backstage/integration';
import { UrlReaderService } from '@backstage/backend-plugin-api';
/**
 * @public
 */
export declare const createConfluenceToMarkdownAction: (options: {
    reader: UrlReaderService;
    integrations: ScmIntegrations;
    config: Config;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    confluenceUrls: string[];
    repoUrl: string;
}, {
    repo?: string | undefined;
    owner?: string | undefined;
}, "v2">;
