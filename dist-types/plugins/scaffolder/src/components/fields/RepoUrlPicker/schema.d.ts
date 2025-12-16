/**
 * @public
 */
export declare const RepoUrlPickerFieldSchema: import("@backstage/plugin-scaffolder-react").FieldSchema<string, {
    allowedOrganizations?: string[] | undefined;
    allowedOwners?: string[] | undefined;
    allowedProjects?: string[] | undefined;
    allowedRepos?: string[] | undefined;
    allowedHosts?: string[] | undefined;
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
 * `RepoUrlPicker` field extension.
 *
 * @public
 * @deprecated this will be removed as it's no longer used
 */
export type RepoUrlPickerUiOptions = NonNullable<(typeof RepoUrlPickerFieldSchema.TProps.uiSchema)['ui:options']>;
export type RepoUrlPickerProps = typeof RepoUrlPickerFieldSchema.TProps;
export declare const RepoUrlPickerSchema: import("@backstage/plugin-scaffolder-react").CustomFieldExtensionSchema;
