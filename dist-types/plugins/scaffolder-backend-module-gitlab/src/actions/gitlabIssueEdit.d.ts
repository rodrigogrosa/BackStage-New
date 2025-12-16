import { ScmIntegrationRegistry } from '@backstage/integration';
/**
 * Creates a `gitlab:issue:edit` Scaffolder action.
 *
 * @param options - Templating configuration.
 * @public
 */
export declare const editGitlabIssueAction: (options: {
    integrations: ScmIntegrationRegistry;
}) => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    repoUrl: string;
    projectId: number;
    issueIid: number;
    token?: string | undefined;
    addLabels?: string | undefined;
    assignees?: number[] | undefined;
    confidential?: boolean | undefined;
    description?: string | undefined;
    discussionLocked?: boolean | undefined;
    dueDate?: string | undefined;
    epicId?: number | undefined;
    issueType?: "issue" | "task" | "incident" | "test_case" | undefined;
    labels?: string | undefined;
    milestoneId?: number | undefined;
    removeLabels?: string | undefined;
    stateEvent?: "close" | "reopen" | undefined;
    title?: string | undefined;
    updatedAt?: string | undefined;
    weight?: number | undefined;
}, {
    issueUrl: string;
    projectId: number;
    issueId: number;
    issueIid: number;
    state: string;
    title: string;
    updatedAt: string;
}, "v2">;
