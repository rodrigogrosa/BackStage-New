import { AuthService, BackstageCredentials, BackstageUserInfo, DatabaseService, DiscoveryService, HttpAuthService, RootInstanceMetadataService, PermissionsService, RootConfigService, SchedulerService, ServiceFactory, UserInfoService, RootLoggerService } from '@backstage/backend-plugin-api';
import { EventsService } from '@backstage/plugin-events-node';
import { AuthorizeResult } from '@backstage/plugin-permission-common';
import { JsonObject } from '@backstage/types';
import { Knex } from 'knex';
/**
 * Mock implementations of the core services, to be used in tests.
 *
 * @public
 * @remarks
 *
 * There are some variations among the services depending on what needs tests
 * might have, but overall there are three main usage patterns:
 *
 * 1. Creating an actual fake service instance, often with a simplified version
 * of functionality, by calling the mock service itself as a function.
 *
 * ```ts
 * // The function often accepts parameters that control its behavior
 * const foo = mockServices.foo();
 * ```
 *
 * 2. Creating a mock service, where all methods are replaced with jest mocks, by
 * calling the service's `mock` function.
 *
 * ```ts
 * // You can optionally supply a subset of its methods to implement
 * const foo = mockServices.foo.mock({
 *   someMethod: () => 'mocked result',
 * });
 * // After exercising your test, you can make assertions on the mock:
 * expect(foo.someMethod).toHaveBeenCalledTimes(2);
 * expect(foo.otherMethod).toHaveBeenCalledWith(testData);
 * ```
 *
 * 3. Creating a service factory that behaves similarly to the mock as per above.
 *
 * ```ts
 * await startTestBackend({
 *   features: [
 *     mockServices.foo.factory({
 *       someMethod: () => 'mocked result',
 *     })
 *   ],
 * });
 * ```
 */
export declare namespace mockServices {
    function rootConfig(options?: rootConfig.Options): RootConfigService & {
        update(options: {
            data: JsonObject;
        }): void;
    };
    namespace rootConfig {
        type Options = {
            data?: JsonObject;
        };
        const factory: (options?: Options | undefined) => ServiceFactory<RootConfigService, "root", "singleton">;
        const mock: (partialImpl?: Partial<RootConfigService> | undefined) => import("./simpleMock").ServiceMock<RootConfigService>;
    }
    function rootLogger(options?: rootLogger.Options): RootLoggerService;
    namespace rootLogger {
        type Options = {
            level?: 'none' | 'error' | 'warn' | 'info' | 'debug';
        };
        const factory: (options?: Options | undefined) => ServiceFactory<RootLoggerService, "root", "singleton">;
        const mock: (partialImpl?: Partial<RootLoggerService> | undefined) => import("./simpleMock").ServiceMock<RootLoggerService>;
    }
    namespace auditor {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").AuditorService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").AuditorService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").AuditorService>;
    }
    function auth(options?: {
        pluginId?: string;
        disableDefaultAuthPolicy?: boolean;
    }): AuthService;
    namespace auth {
        const factory: () => ServiceFactory<AuthService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<AuthService> | undefined) => import("./simpleMock").ServiceMock<AuthService>;
    }
    function discovery(): DiscoveryService;
    namespace discovery {
        const factory: () => ServiceFactory<DiscoveryService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<DiscoveryService> | undefined) => import("./simpleMock").ServiceMock<DiscoveryService>;
    }
    /**
     * Creates a mock implementation of the `HttpAuthService`.
     *
     * By default all requests without credentials are treated as requests from
     * the default mock user principal. This behavior can be configured with the
     * `defaultCredentials` option.
     */
    function httpAuth(options?: {
        pluginId?: string;
        /**
         * The default credentials to use if there are no credentials present in the
         * incoming request.
         *
         * By default all requests without credentials are treated as authenticated
         * as the default mock user as returned from `mockCredentials.user()`.
         */
        defaultCredentials?: BackstageCredentials;
    }): HttpAuthService;
    namespace httpAuth {
        /**
         * Creates a mock service factory for the `HttpAuthService`.
         *
         * By default all requests without credentials are treated as requests from
         * the default mock user principal. This behavior can be configured with the
         * `defaultCredentials` option.
         */
        const factory: (options?: {
            defaultCredentials?: BackstageCredentials;
        }) => ServiceFactory<HttpAuthService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<HttpAuthService> | undefined) => import("./simpleMock").ServiceMock<HttpAuthService>;
    }
    /**
     * Creates a mock implementation of the `UserInfoService`.
     *
     * By default it extracts the user's entity ref from a user principal and
     * returns that as the only ownership entity ref, but this can be overridden
     * by passing in a custom set of user info.
     */
    function userInfo(customInfo?: Partial<BackstageUserInfo>): UserInfoService;
    namespace userInfo {
        /**
         * Creates a mock service factory for the `UserInfoService`.
         *
         * By default it extracts the user's entity ref from a user principal and
         * returns that as the only ownership entity ref.
         */
        const factory: () => ServiceFactory<UserInfoService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<UserInfoService> | undefined) => import("./simpleMock").ServiceMock<UserInfoService>;
    }
    namespace cache {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").CacheService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").CacheService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").CacheService>;
    }
    /**
     * Creates a mock implementation of the
     * {@link @backstage/backend-plugin-api#coreServices.database}. Just returns
     * the given `knex` instance, which is useful in combination with the
     * {@link TestDatabases} facility.
     */
    function database(options: {
        knex: Knex;
        migrations?: {
            skip?: boolean;
        };
    }): DatabaseService;
    namespace database {
        /**
         * Creates a mock factory for the
         * {@link @backstage/backend-plugin-api#coreServices.database}. Just returns
         * the given `knex` instance if you supply one, which is useful in
         * combination with the {@link TestDatabases} facility. Otherwise, it
         * returns the regular default database factory which reads config settings.
         */
        const factory: (options?: {
            knex: Knex;
            migrations?: {
                skip?: boolean;
            };
        }) => ServiceFactory<DatabaseService, "plugin", "singleton">;
        /**
         * Creates a mock of the
         * {@link @backstage/backend-plugin-api#coreServices.database}, optionally
         * with some given method implementations.
         */
        const mock: (partialImpl?: Partial<DatabaseService> | undefined) => import("./simpleMock").ServiceMock<DatabaseService>;
    }
    namespace rootHealth {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").RootHealthService, "root", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").RootHealthService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").RootHealthService>;
    }
    namespace httpRouter {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").HttpRouterService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").HttpRouterService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").HttpRouterService>;
    }
    namespace rootHttpRouter {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").RootHttpRouterService, "root", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").RootHttpRouterService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").RootHttpRouterService>;
    }
    namespace lifecycle {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").LifecycleService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").LifecycleService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").LifecycleService>;
    }
    namespace logger {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").LoggerService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").LoggerService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").LoggerService>;
    }
    /**
     * Creates a functional mock implementation of the
     * {@link @backstage/backend-plugin-api#PermissionsService}.
     */
    function permissions(options?: {
        result: AuthorizeResult.ALLOW | AuthorizeResult.DENY;
    }): PermissionsService;
    namespace permissions {
        /**
         * Creates a mock factory for the
         * {@link @backstage/backend-plugin-api#coreServices.permissions}. Just
         * returns the given `result` if you supply one. Otherwise, it returns the
         * regular default permissions factory.
         */
        const factory: (options?: {
            result: AuthorizeResult.ALLOW | AuthorizeResult.DENY;
        }) => ServiceFactory<PermissionsService, "plugin", "singleton">;
        /**
         * Creates a mock of the
         * {@link @backstage/backend-plugin-api#coreServices.permissions},
         * optionally with some given method implementations.
         */
        const mock: (partialImpl?: Partial<PermissionsService> | undefined) => import("./simpleMock").ServiceMock<PermissionsService>;
    }
    namespace permissionsRegistry {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").PermissionsRegistryService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").PermissionsRegistryService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").PermissionsRegistryService>;
    }
    namespace rootLifecycle {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").RootLifecycleService, "root", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").RootLifecycleService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").RootLifecycleService>;
    }
    function scheduler(): SchedulerService;
    namespace scheduler {
        const factory: (options?: {
            skipTaskRunOnStartup?: boolean;
            includeManualTasksOnStartup?: boolean;
            includeInitialDelayedTasksOnStartup?: boolean;
        }) => ServiceFactory<SchedulerService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<SchedulerService> | undefined) => import("./simpleMock").ServiceMock<SchedulerService>;
    }
    namespace urlReader {
        const factory: () => ServiceFactory<import("@backstage/backend-plugin-api").UrlReaderService, "plugin", "singleton">;
        const mock: (partialImpl?: Partial<import("@backstage/backend-plugin-api").UrlReaderService> | undefined) => import("./simpleMock").ServiceMock<import("@backstage/backend-plugin-api").UrlReaderService>;
    }
    /**
     * Creates a functional mock implementation of the
     * {@link @backstage/backend-events-node#eventsServiceRef}.
     */
    function events(): EventsService;
    namespace events {
        /**
         * Creates a functional mock factory for the
         * {@link @backstage/backend-events-node#eventsServiceRef}.
         */
        const factory: () => ServiceFactory<EventsService, "plugin", "singleton">;
        /**
         * Creates a mock of the
         * {@link @backstage/backend-events-node#eventsServiceRef}, optionally
         * with some given method implementations.
         */
        const mock: (partialImpl?: Partial<EventsService> | undefined) => import("./simpleMock").ServiceMock<EventsService>;
    }
    function rootInstanceMetadata(): RootInstanceMetadataService;
    namespace rootInstanceMetadata {
        const mock: (partialImpl?: Partial<RootInstanceMetadataService> | undefined) => import("./simpleMock").ServiceMock<RootInstanceMetadataService>;
        const factory: () => ServiceFactory<RootInstanceMetadataService, "root", "singleton">;
    }
}
