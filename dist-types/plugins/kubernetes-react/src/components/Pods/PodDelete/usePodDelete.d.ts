import { PodScope } from './types';
/**
 * Arguments for usePodDelete
 *
 * @public
 */
export interface PodDeleteOptions {
    podScope: PodScope;
}
/**
 * Delete a given pod
 *
 * @public
 */
export declare const usePodDelete: () => (podScope: PodScope) => Promise<{
    text: string;
}>;
