import { ScmAuthApi } from '@backstage/integration-react';
import { ConfigApi } from '@backstage/core-plugin-api';
export interface AzureRepoParts {
    tenantUrl: string;
    repoName: string;
    project: string;
}
export declare function parseAzureUrl(repoUrl: string): AzureRepoParts;
export declare function submitAzurePrToRepo(options: {
    title: string;
    body: string;
    fileContent: string;
    repositoryUrl: string;
}, scmAuthApi: ScmAuthApi, configApi: ConfigApi): Promise<{
    link: string;
    location: string;
}>;
export declare function parseRepoUrl(sourceUrl: string): {
    host: string;
    org: string | undefined;
    project: string | undefined;
    repo: string | undefined;
};
