import { Pod } from 'kubernetes-models/v1';
import { ClusterAttributes, DetectedError } from '@backstage/plugin-kubernetes-common';
/**
 * Wraps a pod with the associated detected errors and cluster
 *
 * @public
 */
export interface PodAndErrors {
    cluster: ClusterAttributes;
    pod: Pod;
    errors: DetectedError[];
}
