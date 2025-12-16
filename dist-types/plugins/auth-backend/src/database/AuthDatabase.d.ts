import { DatabaseService } from '@backstage/backend-plugin-api';
import { Knex } from 'knex';
/**
 * Ensures that a database connection is established exactly once and only when
 * asked for, and runs migrations.
 */
export declare class AuthDatabase {
    #private;
    static create(database: DatabaseService): AuthDatabase;
    static runMigrations(knex: Knex): Promise<void>;
    private constructor();
    get(): Promise<Knex>;
}
