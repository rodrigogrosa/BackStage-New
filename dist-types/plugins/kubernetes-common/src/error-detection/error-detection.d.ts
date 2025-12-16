import { DetectedErrorsByCluster } from './types';
import { ObjectsByEntityResponse } from '@backstage/plugin-kubernetes-common';
/**
 * For each cluster try to find errors in each of the object types provided
 * returning a map of cluster names to errors in that cluster
 *
 * @public
 */
export declare const detectErrors: (objects: ObjectsByEntityResponse) => DetectedErrorsByCluster;
