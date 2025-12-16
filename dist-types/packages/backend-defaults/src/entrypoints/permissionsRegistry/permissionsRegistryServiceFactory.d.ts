import { PermissionsRegistryService } from '@backstage/backend-plugin-api';
/**
 * Permission system integration for registering resources and permissions.
 *
 * See {@link @backstage/core-plugin-api#PermissionsRegistryService}
 * and {@link https://backstage.io/docs/backend-system/core-services/permission-integrations | the service docs}
 * for more information.
 *
 * @public
 */
export declare const permissionsRegistryServiceFactory: import("@backstage/backend-plugin-api").ServiceFactory<PermissionsRegistryService, "plugin", "singleton">;
