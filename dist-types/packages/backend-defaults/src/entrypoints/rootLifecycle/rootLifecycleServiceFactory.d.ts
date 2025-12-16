import { RootLifecycleService } from '@backstage/backend-plugin-api';
/**
 * Registration of backend startup and shutdown lifecycle hooks.
 *
 * See {@link @backstage/code-plugin-api#RootLifecycleService}
 * and {@link https://backstage.io/docs/backend-system/core-services/root-lifecycle | the service docs}
 * for more information.
 *
 * @public
 */
export declare const rootLifecycleServiceFactory: import("@backstage/backend-plugin-api").ServiceFactory<RootLifecycleService, "root", "singleton">;
