/**
 * Service for calling distributed actions
 *
 * See {@link ActionsService}
 * and {@link https://backstage.io/docs/backend-system/core-services/actions | the service docs}
 * for more information.
 *
 * @alpha
 */
export declare const actionsServiceRef: import("@backstage/backend-plugin-api").ServiceRef<import("./ActionsService").ActionsService, "plugin", "singleton">;
/**
 * Service for registering and managing distributed actions.
 *
 * See {@link ActionsRegistryService}
 * and {@link https://backstage.io/docs/backend-system/core-services/actions-registry | the service docs}
 * for more information.
 *
 * @alpha
 */
export declare const actionsRegistryServiceRef: import("@backstage/backend-plugin-api").ServiceRef<import("./ActionsRegistryService").ActionsRegistryService, "plugin", "singleton">;
/**
 * Read information about your current Backstage deployment.
 * @alpha
 */
export declare const rootSystemMetadataServiceRef: import("@backstage/backend-plugin-api").ServiceRef<import("./RootSystemMetadataService").RootSystemMetadataService, "root", "singleton">;
