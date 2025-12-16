import type { Knex } from 'knex';
import { SchemaInfo } from './types';
export declare function getPgSchemaInfo(knex: Knex): Promise<SchemaInfo>;
