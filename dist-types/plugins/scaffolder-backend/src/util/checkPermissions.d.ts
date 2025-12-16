import { BackstageCredentials, PermissionsService } from '@backstage/backend-plugin-api';
import { BasicPermission, PermissionCriteria, PolicyDecision, ResourcePermission } from '@backstage/plugin-permission-common';
import { ConditionTransformer } from '@backstage/plugin-permission-node';
import { SerializedTask } from '@backstage/plugin-scaffolder-node';
import { TaskFilters } from '@backstage/plugin-scaffolder-node';
export type checkPermissionOptions = {
    credentials: BackstageCredentials;
    permissions: BasicPermission[];
    permissionService?: PermissionsService;
};
export type checkTaskPermissionOptions = {
    credentials: BackstageCredentials;
    permissions: ResourcePermission[];
    permissionService?: PermissionsService;
    task: SerializedTask;
    isTaskAuthorized: (decision: PolicyDecision, resource: SerializedTask | undefined) => boolean;
};
export type authorizeConditionsOptions = {
    credentials: BackstageCredentials;
    permission: ResourcePermission;
    permissionService?: PermissionsService;
    transformConditions: ConditionTransformer<TaskFilters>;
};
/**
 * Does a basic check on permissions. Throws 403 error if any permission responds with AuthorizeResult.DENY
 * @public
 */
export declare function checkPermission(options: checkPermissionOptions): Promise<void>;
/**
 * Does a conditional permission check for scaffolder task reading and cancellation.
 * Throws 403 error if permission responds with AuthorizeResult.DENY, or does not resolve to true during the conditional rule check
 * @public
 */
export declare function checkTaskPermission(options: checkTaskPermissionOptions): Promise<void>;
/** Fetches and transforms authorization conditions into filters, or returns `undefined` if the decision is not conditional.
 * @public
 */
export declare const getAuthorizeConditions: (options: authorizeConditionsOptions) => Promise<PermissionCriteria<TaskFilters> | undefined>;
