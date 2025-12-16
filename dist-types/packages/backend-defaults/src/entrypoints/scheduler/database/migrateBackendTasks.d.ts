import { Knex } from 'knex';
export declare const migrationsDir: string;
export declare function migrateBackendTasks(knex: Knex): Promise<void>;
