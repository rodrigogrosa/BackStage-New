import { PodAndErrors } from '../types';
/**
 * Props for PodDrawer
 *
 * @public
 */
export interface PodDrawerProps {
    open?: boolean;
    podAndErrors: PodAndErrors;
}
/**
 * A Drawer for Kubernetes Pods
 *
 * @public
 */
export declare const PodDrawer: ({ podAndErrors, open }: PodDrawerProps) => import("react/jsx-runtime").JSX.Element;
