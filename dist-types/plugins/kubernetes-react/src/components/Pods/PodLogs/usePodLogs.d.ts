import { ContainerScope } from './types';
/**
 * Arguments for usePodLogs
 *
 * @public
 */
export interface PodLogsOptions {
    containerScope: ContainerScope;
    previous?: boolean;
}
/**
 * Retrieves the logs for the given pod
 *
 * @public
 */
export declare const usePodLogs: ({ containerScope, previous }: PodLogsOptions) => import("react-use/esm/useAsyncFn").AsyncState<{
    text: string;
}>;
