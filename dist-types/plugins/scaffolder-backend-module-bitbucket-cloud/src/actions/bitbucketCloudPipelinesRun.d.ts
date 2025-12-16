import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a new action that triggers a run of a bitbucket pipeline
 *
 * @public
 */
export declare const createBitbucketPipelinesRunAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    workspace: string;
    repo_slug: string;
    body?: {
        target?: {
            type?: string | undefined;
            source?: string | undefined;
            commit?: {
                type: string;
                hash: string;
            } | undefined;
            selector?: {
                type: string;
                pattern: string;
            } | undefined;
            ref_name?: string | undefined;
            destination?: string | undefined;
            pull_request?: {
                id: string;
            } | undefined;
            ref_type?: string | undefined;
            destination_commit?: {
                hash: string;
            } | undefined;
        } | undefined;
        variables?: {
            value: string;
            key: string;
            secured: boolean;
        }[] | undefined;
    } | undefined;
    token?: string | undefined;
}, {
    buildNumber?: number | undefined;
    repoUrl?: string | undefined;
    pipelinesUrl?: string | undefined;
}, "v2">;
