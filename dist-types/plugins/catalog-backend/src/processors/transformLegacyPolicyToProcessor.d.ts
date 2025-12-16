import { EntityPolicy } from '@backstage/catalog-model';
import { CatalogProcessor } from '@backstage/plugin-catalog-node';
/**
 * Transform a given entity policy to an entity processor.
 * @param policy - The policy to transform
 * @returns A new entity processor that uses the entity policy.
 * @public
 */
export declare function transformLegacyPolicyToProcessor(policy: EntityPolicy): CatalogProcessor;
