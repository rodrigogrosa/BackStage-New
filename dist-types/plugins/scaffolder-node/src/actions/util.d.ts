import { ScmIntegrationRegistry } from '@backstage/integration';
import { TemplateActionOptions } from './createTemplateAction';
import { Schema } from 'jsonschema';
/**
 * @public
 */
export declare const getRepoSourceDirectory: (workspacePath: string, sourcePath: string | undefined) => string;
/**
 * @public
 */
export declare const parseRepoUrl: (repoUrl: string, integrations: ScmIntegrationRegistry) => {
    repo: string;
    host: string;
    owner?: string;
    organization?: string;
    workspace?: string;
    project?: string;
};
export declare const parseSchemas: (action: TemplateActionOptions<any, any, any>) => {
    inputSchema?: Schema;
    outputSchema?: Schema;
};
/**
 * Filter function to exclude the .git directory and its contents
 * while keeping other files like .gitignore
 * @public
 */
export declare function isNotGitDirectoryOrContents(path: string): boolean;
