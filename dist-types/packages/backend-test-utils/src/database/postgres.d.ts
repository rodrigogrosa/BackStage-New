import { Knex } from 'knex';
import { Engine, TestDatabaseProperties } from './types';
export declare function startPostgresContainer(image: string): Promise<{
    connection: Knex.PgConnectionConfig;
    stopContainer: () => Promise<void>;
}>;
export declare class PostgresEngine implements Engine {
    #private;
    static create(properties: TestDatabaseProperties): Promise<PostgresEngine>;
    constructor(properties: TestDatabaseProperties, connection: Knex.PgConnectionConfig, stopContainer?: () => Promise<void>);
    createDatabaseInstance(): Promise<Knex>;
    shutdown(): Promise<void>;
}
