/**
 * `createScaffolderTemplateConditionalDecision` can be used when authoring policies to
 * create conditional decisions. It requires a permission of type
 * `ResourcePermission<'scaffolder-template'>` to be passed as the first parameter.
 * It's recommended that you use the provided `isResourcePermission` and
 * `isPermission` helper methods to narrow the type of the permission passed to
 * the handle method as shown below.
 *
 * ```
 * // MyAuthorizationPolicy.ts
 * ...
 * import { createScaffolderPolicyDecision } from '@backstage/plugin-scaffolder-backend';
 * import { RESOURCE_TYPE_SCAFFOLDER_TEMPLATE } from '@backstage/plugin-scaffolder-common';
 *
 * class MyAuthorizationPolicy implements PermissionPolicy {
 *   async handle(request, user) {
 *    ...
 *
 *    if (isResourcePermission(request.permission, RESOURCE_TYPE_SCAFFOLDER_TEMPLATE)) {
 *      return createScaffolderConditionalDecision(
 *        request.permission,
 *        { anyOf: [...insert conditions here...] }
 *      );
 *    }
 *
 *    ...
 * }
 *
 * ```
 *
 * @alpha
 */
export declare const createScaffolderTemplateConditionalDecision: (permission: import("@backstage/plugin-permission-common").ResourcePermission<"scaffolder-template">, conditions: import("@backstage/plugin-permission-common").PermissionCriteria<import("@backstage/plugin-permission-common").PermissionCondition<"scaffolder-template">>) => import("@backstage/plugin-permission-common").ConditionalPolicyDecision;
/**
 * These conditions are used when creating conditional decisions for scaffolder
 * templates that are returned by authorization policies.
 *
 * @alpha
 */
export declare const scaffolderTemplateConditions: import("@backstage/plugin-permission-node").Conditions<{
    hasTag: import("@backstage/plugin-permission-node").PermissionRule<import("@backstage/plugin-scaffolder-common").TemplateParametersV1beta3 | import("@backstage/plugin-scaffolder-common").TemplateEntityStepV1beta3, {}, "scaffolder-template", {
        tag: string;
    }>;
}>;
/**
 * @alpha
 */
export declare const createScaffolderActionConditionalDecision: (permission: import("@backstage/plugin-permission-common").ResourcePermission<"scaffolder-action">, conditions: import("@backstage/plugin-permission-common").PermissionCriteria<import("@backstage/plugin-permission-common").PermissionCondition<"scaffolder-action">>) => import("@backstage/plugin-permission-common").ConditionalPolicyDecision;
/**
 *
 * These conditions are used when creating conditional decisions for scaffolder
 * actions that are returned by authorization policies.
 *
 * @alpha
 */
export declare const scaffolderActionConditions: import("@backstage/plugin-permission-node").Conditions<{
    hasActionId: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: import("@backstage/types").JsonObject | undefined;
    }, {}, "scaffolder-action", {
        actionId: string;
    }>;
    hasBooleanProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: import("@backstage/types").JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: boolean | undefined;
    }>;
    hasNumberProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: import("@backstage/types").JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: number | undefined;
    }>;
    hasStringProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: import("@backstage/types").JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: string | undefined;
    }>;
}>;
/**
 * @alpha
 */
export declare const createScaffolderTaskConditionalDecision: (permission: import("@backstage/plugin-permission-common").ResourcePermission<"scaffolder-task">, conditions: import("@backstage/plugin-permission-common").PermissionCriteria<import("@backstage/plugin-permission-common").PermissionCondition<"scaffolder-task">>) => import("@backstage/plugin-permission-common").ConditionalPolicyDecision;
/**
 * These conditions are used when creating conditional decisions for scaffolder
 * tasks that are returned by authorization policies.
 *
 * @alpha
 */
export declare const scaffolderTaskConditions: import("@backstage/plugin-permission-node").Conditions<{
    isTaskOwner: import("@backstage/plugin-permission-node").PermissionRule<import("@backstage/plugin-scaffolder-node").SerializedTask, import("@backstage/plugin-scaffolder-node").TaskFilter, "scaffolder-task", {
        createdBy: string[];
    }>;
}>;
