import type { IObjectMeta } from '@kubernetes-models/apimachinery/apis/meta/v1/ObjectMeta';
import { ClientPodStatus } from '@backstage/plugin-kubernetes-common';
/**
 * Context for Pod Metrics
 *
 * @public
 */
export declare const PodMetricsContext: import("react").Context<Map<string, ClientPodStatus[]>>;
/**
 * @public
 */
export type PodMetricsMatcher = {
    metadata?: IObjectMeta;
};
/**
 * Find metrics matching the provided pod
 *
 * @public
 */
export declare const usePodMetrics: (clusterName: string, matcher: PodMetricsMatcher) => ClientPodStatus | undefined;
