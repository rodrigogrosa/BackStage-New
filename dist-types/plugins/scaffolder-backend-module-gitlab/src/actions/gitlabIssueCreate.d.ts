import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:issues:create` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const createGitlabIssueAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    projectId: number;
    title: string;
    token?: string | undefined;
    assignees?: number[] | undefined;
    confidential?: boolean | undefined;
    description?: string | undefined;
    createdAt?: string | undefined;
    dueDate?: string | undefined;
    discussionToResolve?: string | undefined;
    epicId?: number | undefined;
    labels?: string | undefined;
    issueType?: "issue" | "task" | "incident" | "test_case" | undefined;
    mergeRequestToResolveDiscussionsOf?: number | undefined;
    milestoneId?: number | undefined;
    weight?: number | undefined;
}, {
    issueUrl: string;
    issueId: number;
    issueIid: number;
}, "v2">;
