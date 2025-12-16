import { LifecycleService } from '@backstage/backend-plugin-api';
/**
 * Registration of plugin startup and shutdown lifecycle hooks.
 *
 * See {@link @backstage/code-plugin-api#LifecycleService}
 * and {@link https://backstage.io/docs/backend-system/core-services/lifecycle | the service docs}
 * for more information.
 *
 * @public
 */
export declare const lifecycleServiceFactory: import("@backstage/backend-plugin-api").ServiceFactory<LifecycleService, "plugin", "singleton">;
