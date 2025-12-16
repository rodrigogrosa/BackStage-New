import { Entity } from '@backstage/catalog-model';
import { EntitiesResponseItems } from '../../catalog/types';
export declare function processRawEntitiesResult(serializedEntities: (string | null)[], transform?: (entity: Entity) => Entity): EntitiesResponseItems;
export declare function processEntitiesResponseItems(response: EntitiesResponseItems, transform?: (entity: Entity) => Entity): EntitiesResponseItems;
export declare function entitiesResponseToObjects(response: EntitiesResponseItems): (Entity | null)[];
