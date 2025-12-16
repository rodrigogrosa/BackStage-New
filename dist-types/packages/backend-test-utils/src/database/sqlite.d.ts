import { Knex } from 'knex';
import { Engine, TestDatabaseProperties } from './types';
export declare class SqliteEngine implements Engine {
    #private;
    static create(properties: TestDatabaseProperties): Promise<SqliteEngine>;
    constructor(properties: TestDatabaseProperties);
    createDatabaseInstance(): Promise<Knex>;
    shutdown(): Promise<void>;
}
