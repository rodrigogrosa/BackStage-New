import { JsonValue } from '@backstage/types';
import { EntityPredicate } from './types';
/**
 * Convert an entity predicate to a filter function that can be used to filter entities.
 * @alpha
 */
export declare function entityPredicateToFilterFunction<T extends JsonValue>(entityPredicate: EntityPredicate): (value: T) => boolean;
