import { PodScope } from './types';
/**
 * Props for PodDeleteButton
 *
 * @public
 */
export interface PodDeleteButtonProps {
    podScope: PodScope;
}
/**
 * a Delete button to delete a given pod
 *
 * @public
 */
export declare const PodDeleteButton: ({ podScope }: PodDeleteButtonProps) => import("react/jsx-runtime").JSX.Element;
