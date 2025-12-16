import { Knex } from 'knex';
import { Engine, TestDatabaseProperties } from './types';
export declare function startMysqlContainer(image: string): Promise<{
    connection: Knex.MySqlConnectionConfig;
    stopContainer: () => Promise<void>;
}>;
export declare function parseMysqlConnectionString(connectionString: string): Knex.MySqlConnectionConfig;
export declare class MysqlEngine implements Engine {
    #private;
    static create(properties: TestDatabaseProperties): Promise<MysqlEngine>;
    constructor(properties: TestDatabaseProperties, connection: Knex.MySqlConnectionConfig, stopContainer?: () => Promise<void>);
    createDatabaseInstance(): Promise<Knex>;
    shutdown(): Promise<void>;
}
