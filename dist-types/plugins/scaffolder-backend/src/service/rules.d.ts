import { TemplateEntityStepV1beta3, TemplateParametersV1beta3 } from '@backstage/plugin-scaffolder-common';
import { SerializedTask, TaskFilter } from '@backstage/plugin-scaffolder-node';
import { JsonObject } from '@backstage/types';
export declare const createTemplatePermissionRule: <TParams extends import("@backstage/plugin-permission-common").PermissionRuleParams = undefined>(rule: import("@backstage/plugin-permission-node").PermissionRule<TemplateParametersV1beta3 | TemplateEntityStepV1beta3, {}, "scaffolder-template", TParams>) => import("@backstage/plugin-permission-node").PermissionRule<TemplateParametersV1beta3 | TemplateEntityStepV1beta3, {}, "scaffolder-template", TParams>;
export declare const hasTag: import("@backstage/plugin-permission-node").PermissionRule<TemplateParametersV1beta3 | TemplateEntityStepV1beta3, {}, "scaffolder-template", {
    tag: string;
}>;
export declare const createActionPermissionRule: <TParams extends import("@backstage/plugin-permission-common").PermissionRuleParams = undefined>(rule: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", TParams>) => import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", TParams>;
export declare const hasActionId: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", {
    actionId: string;
}>;
export declare const hasProperty: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", {
    key: string;
    value?: string | number | boolean | null | undefined;
}>;
export declare const hasBooleanProperty: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", {
    key: string;
    value?: boolean | undefined;
}>;
export declare const hasNumberProperty: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", {
    key: string;
    value?: number | undefined;
}>;
export declare const hasStringProperty: import("@backstage/plugin-permission-node").PermissionRule<{
    action: string;
    input: JsonObject | undefined;
}, {}, "scaffolder-action", {
    key: string;
    value?: string | undefined;
}>;
export declare const createTaskPermissionRule: <TParams extends import("@backstage/plugin-permission-common").PermissionRuleParams = undefined>(rule: import("@backstage/plugin-permission-node").PermissionRule<SerializedTask, TaskFilter, "scaffolder-task", TParams>) => import("@backstage/plugin-permission-node").PermissionRule<SerializedTask, TaskFilter, "scaffolder-task", TParams>;
export declare const isTaskOwner: import("@backstage/plugin-permission-node").PermissionRule<SerializedTask, TaskFilter, "scaffolder-task", {
    createdBy: string[];
}>;
export declare const scaffolderTemplateRules: {
    hasTag: import("@backstage/plugin-permission-node").PermissionRule<TemplateParametersV1beta3 | TemplateEntityStepV1beta3, {}, "scaffolder-template", {
        tag: string;
    }>;
};
export declare const scaffolderActionRules: {
    hasActionId: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: JsonObject | undefined;
    }, {}, "scaffolder-action", {
        actionId: string;
    }>;
    hasBooleanProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: boolean | undefined;
    }>;
    hasNumberProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: number | undefined;
    }>;
    hasStringProperty: import("@backstage/plugin-permission-node").PermissionRule<{
        action: string;
        input: JsonObject | undefined;
    }, {}, "scaffolder-action", {
        key: string;
        value?: string | undefined;
    }>;
};
export declare const scaffolderTaskRules: {
    isTaskOwner: import("@backstage/plugin-permission-node").PermissionRule<SerializedTask, TaskFilter, "scaffolder-task", {
        createdBy: string[];
    }>;
};
