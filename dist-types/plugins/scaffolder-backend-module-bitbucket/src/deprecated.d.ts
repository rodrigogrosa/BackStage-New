import * as bitbucketCloud from '@backstage/plugin-scaffolder-backend-module-bitbucket-cloud';
import * as bitbucketServer from '@backstage/plugin-scaffolder-backend-module-bitbucket-server';
export { createPublishBitbucketAction } from './actions/bitbucket';
/**
 * @public
 * @deprecated use import from `@backstage/plugin-scaffolder-backend-module-bitbucket-cloud` instead
 */
export declare const createPublishBitbucketCloudAction: typeof bitbucketCloud.createPublishBitbucketCloudAction;
/**
 * @public
 * @deprecated use import from `@backstage/plugin-scaffolder-backend-module-bitbucket-cloud` instead
 */
export declare const createBitbucketPipelinesRunAction: (options: {
    integrations: import("@backstage/integration").ScmIntegrationRegistry;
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
/**
 * @public
 * @deprecated use import from `@backstage/plugin-scaffolder-backend-module-bitbucket-server` instead
 */
export declare const createPublishBitbucketServerAction: typeof bitbucketServer.createPublishBitbucketServerAction;
/**
 * @public
 * @deprecated use import from `@backstage/plugin-scaffolder-backend-module-bitbucket-server` instead
 */
export declare const createPublishBitbucketServerPullRequestAction: typeof bitbucketServer.createPublishBitbucketServerPullRequestAction;
