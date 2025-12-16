import { LoggerService } from '@backstage/backend-plugin-api';
import { GitLabIntegration, ScmIntegrationRegistry } from '@backstage/integration';
import { Gitlab, GroupSchema, RepositoryTreeSchema } from '@gitbeaker/rest';
import { z } from 'zod';
import commonGitlabConfig from './commonGitlabConfig';
import { SerializedFile } from '@backstage/plugin-scaffolder-node';
export declare const parseRepoHost: (repoUrl: string) => string;
export declare const getToken: (config: z.infer<typeof commonGitlabConfig>, integrations: ScmIntegrationRegistry) => {
    token: string;
    integrationConfig: GitLabIntegration;
};
export type RepoSpec = {
    repo: string;
    host: string;
    owner?: string;
};
export declare const parseRepoUrl: (repoUrl: string, integrations: ScmIntegrationRegistry) => RepoSpec;
export declare function getClient(props: {
    host: string;
    token?: string;
    integrations: ScmIntegrationRegistry;
}): InstanceType<typeof Gitlab>;
export declare function convertDate(inputDate: string | undefined, defaultDate: string): string;
export declare function getTopLevelParentGroup(client: InstanceType<typeof Gitlab>, groupId: number): Promise<GroupSchema>;
export declare function checkEpicScope(client: InstanceType<typeof Gitlab>, projectId: number, epicId: number): Promise<boolean>;
export declare function getFileAction(fileInfo: {
    file: SerializedFile;
    targetPath?: string;
}, target: {
    repoID: string;
    branch: string;
}, api: InstanceType<typeof Gitlab>, logger: LoggerService, remoteFiles: RepositoryTreeSchema[], defaultCommitAction?: 'create' | 'delete' | 'update' | 'skip' | 'auto'): Promise<'create' | 'delete' | 'update' | 'skip'>;
