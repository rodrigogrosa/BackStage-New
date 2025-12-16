import { PermissionRule } from '@backstage/plugin-permission-node';
import { TemplateEntityStepV1beta3, TemplateParametersV1beta3 } from '@backstage/plugin-scaffolder-common';
import { RESOURCE_TYPE_SCAFFOLDER_ACTION, RESOURCE_TYPE_SCAFFOLDER_TASK, RESOURCE_TYPE_SCAFFOLDER_TEMPLATE } from '@backstage/plugin-scaffolder-common/alpha';
import { PermissionRuleParams } from '@backstage/plugin-permission-common';
import { SerializedTask } from '@backstage/plugin-scaffolder-node';
/**
 *
 * @public
 */
export type ScaffolderPermissionRuleInput = TemplatePermissionRuleInput | ActionPermissionRuleInput | TaskPermissionRuleInput;
/**
 * @public
 */
export type TemplatePermissionRuleInput<TParams extends PermissionRuleParams = PermissionRuleParams> = PermissionRule<TemplateEntityStepV1beta3 | TemplateParametersV1beta3, {}, typeof RESOURCE_TYPE_SCAFFOLDER_TEMPLATE, TParams>;
export declare function isTemplatePermissionRuleInput(permissionRule: ScaffolderPermissionRuleInput): permissionRule is TemplatePermissionRuleInput;
/**
 *
 * @public
 */
export type ActionPermissionRuleInput<TParams extends PermissionRuleParams = PermissionRuleParams> = PermissionRule<TemplateEntityStepV1beta3 | TemplateParametersV1beta3, {}, typeof RESOURCE_TYPE_SCAFFOLDER_ACTION, TParams>;
export declare function isActionPermissionRuleInput(permissionRule: ScaffolderPermissionRuleInput): permissionRule is ActionPermissionRuleInput;
/**
 * @public
 */
export type TaskPermissionRuleInput<TParams extends PermissionRuleParams = PermissionRuleParams> = PermissionRule<SerializedTask, {
    key: string;
    values?: string[];
}, typeof RESOURCE_TYPE_SCAFFOLDER_TASK, TParams>;
export declare function isTaskPermissionRuleInput(permissionRule: ScaffolderPermissionRuleInput): permissionRule is TaskPermissionRuleInput;
