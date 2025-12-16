export declare const RepoBranchPickerFieldSchema: import("@backstage/plugin-scaffolder-react").FieldSchema<string, {
    requestUserCredentials?: {
        secretsKey: string;
        additionalScopes?: {
            github?: string[] | undefined;
            gitlab?: string[] | undefined;
            bitbucket?: string[] | undefined;
            azure?: string[] | undefined;
            gerrit?: string[] | undefined;
            gitea?: string[] | undefined;
        } | undefined;
    } | undefined;
}>;
/**
 * The input props that can be specified under `ui:options` for the
 * `RepoBranchPicker` field extension.
 */
export type RepoBranchPickerUiOptions = NonNullable<(typeof RepoBranchPickerFieldSchema.TProps.uiSchema)['ui:options']>;
export type RepoBranchPickerProps = typeof RepoBranchPickerFieldSchema.TProps;
export declare const RepoBranchPickerSchema: import("@backstage/plugin-scaffolder-react").CustomFieldExtensionSchema;
