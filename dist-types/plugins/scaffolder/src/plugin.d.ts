/**
 * The main plugin export for the scaffolder.
 * @public
 */
export declare const scaffolderPlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
    selectedTemplate: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/templates/:namespace/:templateName">>;
    ongoingTask: import("@backstage/core-plugin-api").SubRouteRef<import("@backstage/core-plugin-api").PathParams<"/tasks/:taskId">>;
    actions: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    listTasks: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    edit: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    editor: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    customFields: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    templateForm: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
    templatingExtensions: import("@backstage/core-plugin-api").SubRouteRef<undefined>;
}, {
    registerComponent: import("@backstage/core-plugin-api").ExternalRouteRef<undefined, true>;
    viewTechDoc: import("@backstage/core-plugin-api").ExternalRouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }, true>;
}>;
/**
 * A field extension for selecting an Entity that exists in the Catalog.
 *
 * @public
 */
export declare const EntityPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, {
    defaultKind?: string | undefined;
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowedKinds?: string[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * The field extension for selecting a name for a new Entity in the Catalog.
 *
 * @public
 */
export declare const EntityNamePickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, any>;
/**
 * A field extension for selecting multiple entities that exists in the Catalog.
 *
 * @public
 */
export declare const MultiEntityPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string[], {
    defaultKind?: string | undefined;
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * The field extension which provides the ability to select a RepositoryUrl.
 * Currently, this is an encoded URL that looks something like the following `github.com?repo=myRepoName&owner=backstage`.
 *
 * @public
 */
export declare const RepoUrlPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, {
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
 * A field extension for picking users and groups out of the Catalog.
 *
 * @public
 */
export declare const OwnerPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, {
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowedKinds?: string[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * A field extension for picking groups a user belongs to out of the catalog.
 *
 * @public
 */
export declare const MyGroupsPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, any>;
/**
 * The Router and main entrypoint to the Scaffolder plugin.
 *
 * @public
 */
export declare const ScaffolderPage: (props: import("react").PropsWithChildren<import("./components").RouterProps>) => import("react/jsx-runtime").JSX.Element;
/**
 * A field extension to show all the Entities that are owned by the current logged-in User for use in templates.
 *
 * @public
 */
export declare const OwnedEntityPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, {
    defaultKind?: string | undefined;
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowedKinds?: string[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * EntityTagsPickerFieldExtension
 * @public
 */
export declare const EntityTagsPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string[], {
    helperText?: string | undefined;
    showCounts?: boolean | undefined;
    kinds?: string[] | undefined;
}>;
/**
 * A field extension to select a branch from a repository.
 *
 * @public
 */
export declare const RepoBranchPickerFieldExtension: import("@backstage/plugin-scaffolder-react").FieldExtensionComponent<string, {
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
