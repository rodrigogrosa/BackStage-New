/**
 * Permission system integration for authorization of user actions.
 *
 * See {@link @backstage/code-plugin-api#PermissionsService}
 * and {@link https://backstage.io/docs/backend-system/core-services/permissions | the service docs}
 * for more information.
 *
 * @public
 */
export declare const permissionsServiceFactory: import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").PermissionsService, "plugin", "singleton">;
