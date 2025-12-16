import { CompoundEntityRef, Entity } from '@backstage/catalog-model';
import { EntityRefPresentationSnapshot } from './EntityPresentationApi';
/**
 * This returns the default representation of an entity.
 *
 * @public
 * @param entityOrRef - Either an entity, or a ref to it.
 * @param context - Contextual information that may affect the presentation.
 */
export declare function defaultEntityPresentation(entityOrRef: Entity | CompoundEntityRef | string, context?: {
    defaultKind?: string;
    defaultNamespace?: string;
}): EntityRefPresentationSnapshot;
