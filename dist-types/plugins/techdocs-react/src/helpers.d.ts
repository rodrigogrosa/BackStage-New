import { Config } from '@backstage/config';
import { CompoundEntityRef, Entity } from '@backstage/catalog-model';
import { RouteFunc } from '@backstage/core-plugin-api';
/**
 * Lower-case entity triplets by default, but allow override.
 *
 * @public
 */
export declare function toLowercaseEntityRefMaybe(entityRef: CompoundEntityRef, config: Config): CompoundEntityRef;
/**
 * Get the entity path annotation from the given entity and ensure it starts with a slash.
 *
 * @public
 */
export declare function getEntityRootTechDocsPath(entity: Entity): string;
/**
 * Build the TechDocs URL for the given entity. This helper should be used anywhere there
 * is a link to an entity's TechDocs.
 *
 * @public
 */
export declare const buildTechDocsURL: (entity: Entity, routeFunc: RouteFunc<{
    namespace: string;
    kind: string;
    name: string;
}> | undefined) => string | undefined;
