import { EntityPredicate } from '../predicates';
import { Entity } from '@backstage/catalog-model';
import { AppNode } from '@backstage/frontend-plugin-api';
export declare function resolveEntityFilterData(filter: ((entity: Entity) => boolean) | EntityPredicate | string | undefined, config: {
    filter?: EntityPredicate | string;
}, node: AppNode): Generator<import("@backstage/frontend-plugin-api").ExtensionDataValue<string, "catalog.entity-filter-expression"> | import("@backstage/frontend-plugin-api").ExtensionDataValue<(entity: Entity) => boolean, "catalog.entity-filter-function">, void, unknown>;
