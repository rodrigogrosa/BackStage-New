import { LifecycleService, LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import knexFactory, { Knex } from 'knex';
import { Connector } from '../types';
/**
 * Creates a knex mysql database connection
 *
 * @param dbConfig - The database config
 * @param overrides - Additional options to merge with the config
 */
export declare function createMysqlDatabaseClient(dbConfig: Config, overrides?: Knex.Config): knexFactory.Knex<any, unknown[]>;
/**
 * Builds a knex mysql database connection
 *
 * @param dbConfig - The database config
 * @param overrides - Additional options to merge with the config
 */
export declare function buildMysqlDatabaseConfig(dbConfig: Config, overrides?: Knex.Config): any;
/**
 * Gets the mysql connection config
 *
 * @param dbConfig - The database config
 * @param parseConnectionString - Flag to explicitly control connection string parsing
 */
export declare function getMysqlConnectionConfig(dbConfig: Config, parseConnectionString?: boolean): Knex.MySqlConnectionConfig | string;
/**
 * Parses a mysql connection string.
 *
 * e.g. mysql://examplename:somepassword@examplehost:3306/dbname
 * @param connectionString - The mysql connection string
 */
export declare function parseMysqlConnectionString(connectionString: string): Knex.MySqlConnectionConfig;
/**
 * Creates the missing mysql database if it does not exist
 *
 * @param dbConfig - The database config
 * @param databases - The names of the databases to create
 */
export declare function ensureMysqlDatabaseExists(dbConfig: Config, ...databases: Array<string>): Promise<void>;
/**
 * Drops the given mysql databases.
 *
 * @param dbConfig - The database config
 * @param databases - The names of the databases to create
 */
export declare function dropMysqlDatabase(dbConfig: Config, ...databases: Array<string>): Promise<void>;
export declare class MysqlConnector implements Connector {
    private readonly config;
    private readonly prefix;
    constructor(config: Config, prefix: string);
    getClient(pluginId: string, _deps: {
        logger: LoggerService;
        lifecycle: LifecycleService;
    }): Promise<Knex>;
    /**
     * Provides the canonical database name for a given plugin.
     *
     * This method provides the effective database name which is determined using
     * global and plugin specific database config. If no explicit database name,
     * this method will provide a generated name which is the pluginId prefixed
     * with 'backstage_plugin_'.
     *
     * @param pluginId - Lookup the database name for given plugin
     * @returns String representing the plugin's database name
     */
    private getDatabaseName;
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
    private getRoleConfig;
    /**
     * Provides the knexConfig which should be used for a given plugin.
     *
     * @param pluginId - Plugin to get the knexConfig for
     * @returns The merged knexConfig value or undefined if it isn't specified
     */
    private getAdditionalKnexConfig;
    private getEnsureExistsConfig;
    private getPluginDivisionModeConfig;
    /**
     * Provides a Knex connection plugin config by combining base and plugin
     * config.
     *
     * This method provides a baseConfig for a plugin database connector. If the
     * client type has not been overridden, the global connection config will be
     * included with plugin specific config as the base. Values from the plugin
     * connection take precedence over the base. Base database name is omitted
     * unless `pluginDivisionMode` is set to `schema`.
     */
    private getConnectionConfig;
    /**
     * Provides a Knex database config for a given plugin.
     *
     * This method provides a Knex configuration object along with the plugin's
     * client type.
     *
     * @param pluginId - The plugin that the database config should correspond with
     */
    private getConfigForPlugin;
    /**
     * Provides a partial `Knex.Config`• database name override for a given plugin.
     *
     * @param pluginId - Target plugin to get database name override
     * @returns Partial `Knex.Config` with database name override
     */
    private getDatabaseOverrides;
}
