import { ScmIntegrationRegistry } from '@backstage/integration';
import { Gitlab } from '@gitbeaker/rest';
export declare function createGitlabApi(options: {
    integrations: ScmIntegrationRegistry;
    token?: string;
    repoUrl: string;
}): InstanceType<typeof Gitlab>;
export declare function getErrorMessage(e: unknown): string;
