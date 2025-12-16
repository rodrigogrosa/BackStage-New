import type { IAPIGroupList } from '@kubernetes-models/apimachinery/apis/meta/v1';
/**
 * Arguments for useApiResources
 *
 * @public
 */
export interface ApiResourcesOptions {
    clusterName: string;
}
/**
 * Retrieves the logs for the given pod
 *
 * @public
 */
export declare const useApiResources: ({ clusterName }: ApiResourcesOptions) => import("react-use/esm/useAsyncFn").AsyncState<IAPIGroupList>;
