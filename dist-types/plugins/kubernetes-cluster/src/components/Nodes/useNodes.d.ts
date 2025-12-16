import { NodeList } from 'kubernetes-models/v1';
/**
 * Arguments for useApiResources
 *
 * @public
 */
export interface useNodesOptions {
    clusterName: string;
}
/**
 * Retrieves nodes for a cluster
 *
 * @public
 */
export declare const useNodes: ({ clusterName }: useNodesOptions) => import("react-use/esm/useAsyncFn").AsyncState<NodeList>;
