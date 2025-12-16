import type { Knex } from 'knex';
export type SchemaColumnInfo = {
    name: string;
    type: string;
    nullable: boolean;
    maxLength: number | null;
    defaultValue: Knex.Value;
};
export type SchemaIndexInfo = {
    name: string;
    unique: boolean;
    primary: boolean;
    columns: string[];
};
export type SchemaTableInfo = {
    name: string;
    columns: Record<string, SchemaColumnInfo>;
    indices: Record<string, SchemaIndexInfo>;
};
export type SchemaSequenceInfo = {
    name: string;
    type: string;
};
export type SchemaInfo = {
    tables: Record<string, SchemaTableInfo>;
    sequences: Record<string, SchemaSequenceInfo>;
};
