import type { Cluster } from '@aws-sdk/client-eks';
import type { Entity } from '@backstage/catalog-model';
/**
 * Options for the EKS cluster entity callback function
 *
 * @public
 */
export type EksClusterEntityTransformer = (cluster: Cluster, accountId: string) => Promise<Entity>;
