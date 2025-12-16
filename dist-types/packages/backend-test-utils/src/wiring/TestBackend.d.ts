import { Backend } from '@backstage/backend-app-api';
import { BackendFeature, ExtensionPoint } from '@backstage/backend-plugin-api';
import { ExtendedHttpServer } from '@backstage/backend-defaults/rootHttpRouter';
/** @public */
export interface TestBackendOptions<TExtensionPoints extends any[]> {
    extensionPoints?: readonly [
        ...{
            [index in keyof TExtensionPoints]: [
                ExtensionPoint<TExtensionPoints[index]>,
                Partial<TExtensionPoints[index]>
            ];
        }
    ];
    features?: Array<BackendFeature | Promise<{
        default: BackendFeature;
    }>>;
}
/** @public */
export interface TestBackend extends Backend {
    /**
     * Provides access to the underling HTTP server for use with utilities
     * such as `supertest`.
     *
     * If the root http router service has been replaced, this will throw an error.
     */
    readonly server: ExtendedHttpServer;
}
export declare const defaultServiceFactories: (import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").AuditorService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootLoggerService, "root", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").AuthService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").CacheService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").DatabaseService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").HttpAuthService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").HttpRouterService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").LifecycleService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").LoggerService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").PermissionsService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").PermissionsRegistryService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootConfigService, "root", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootHealthService, "root", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").RootLifecycleService, "root", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").SchedulerService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").UrlReaderService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api").UserInfoService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/plugin-events-node").EventsService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api/alpha").ActionsRegistryService, "plugin", "singleton"> | import("@backstage/backend-plugin-api").ServiceFactory<import("@backstage/backend-plugin-api/alpha").ActionsService, "plugin", "singleton">)[];
/** @public */
export declare function startTestBackend<TExtensionPoints extends any[]>(options: TestBackendOptions<TExtensionPoints>): Promise<TestBackend>;
