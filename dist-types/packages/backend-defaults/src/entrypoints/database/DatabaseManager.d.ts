import { DatabaseService, LifecycleService, LoggerService, RootConfigService, RootLifecycleService, RootLoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { Knex } from 'knex';
import { Connector } from './types';
/**
 * Creation options for {@link DatabaseManager}.
 *
 * @public
 */
export type DatabaseManagerOptions = {
    migrations?: DatabaseService['migrations'];
    rootLogger?: RootLoggerService;
    rootLifecycle?: RootLifecycleService;
};
/**
 * Testable implementation class for {@link DatabaseManager} below.
 */
export declare class DatabaseManagerImpl {
    private readonly config;
    private readonly connectors;
    private readonly options?;
    private readonly databaseCache;
    private readonly keepaliveIntervals;
    constructor(config: Config, connectors: Record<string, Connector>, options?: DatabaseManagerOptions, databaseCache?: Map<string, Promise<Knex>>, keepaliveIntervals?: Map<string, NodeJS.Timeout>);
    /**
     * Generates a DatabaseService for consumption by plugins.
     *
     * @param pluginId - The plugin that the database manager should be created for. Plugin names
     * should be unique as they are used to look up database config overrides under
     * `backend.database.plugin`.
     */
    forPlugin(pluginId: string, deps: {
        logger: LoggerService;
        lifecycle: LifecycleService;
    }): DatabaseService;
    /**
     * Destroys all known connections.
     */
    private shutdown;
    /**
     * Provides the client type which should be used for a given plugin.
     *
     * The client type is determined by plugin specific config if present.
     * Otherwise the base client is used as the fallback.
     *
     * @param pluginId - Plugin to get the client type for
     * @returns Object with client type returned as `client` and boolean
     *          representing whether or not the client was overridden as
     *          `overridden`
     */
    private getClientType;
    /**
     * Provides a scoped Knex client for a plugin as per application config.
     *
     * @param pluginId - Plugin to get a Knex client for
     * @returns Promise which resolves to a scoped Knex database client for a
     *          plugin
     */
    private getDatabase;
    private startKeepaliveLoop;
}
/**
 * Manages database connections for Backstage backend plugins.
 *
 * @public
 * @remarks
 *
 * The database manager allows the user to set connection and client settings on
 * a per pluginId basis by defining a database config block under
 * `plugin.<pluginId>` in addition to top level defaults. Optionally, a user may
 * set `prefix` which is used to prefix generated database names if config is
 * not provided.
 */
export declare class DatabaseManager {
    /**
     * Creates a {@link DatabaseManager} from `backend.database` config.
     *
     * @param config - The loaded application configuration.
     * @param options - An optional configuration object.
     */
    static fromConfig(config: RootConfigService, options?: DatabaseManagerOptions): DatabaseManager;
    private readonly impl;
    private constructor();
    /**
     * Generates a DatabaseService for consumption by plugins.
     *
     * @param pluginId - The plugin that the database manager should be created for. Plugin names
     * should be unique as they are used to look up database config overrides under
     * `backend.database.plugin`.
     */
    forPlugin(pluginId: string, deps: {
        logger: LoggerService;
        lifecycle: LifecycleService;
    }): DatabaseService;
}
