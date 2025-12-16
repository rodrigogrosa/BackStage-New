import { EntityFilter } from '@backstage/plugin-catalog-node';
import { Knex } from 'knex';
export declare function applyEntityFilterToQuery(options: {
    filter: EntityFilter;
    targetQuery: Knex.QueryBuilder;
    onEntityIdField: string;
    knex: Knex;
    strategy?: 'in' | 'join';
}): Knex.QueryBuilder;
