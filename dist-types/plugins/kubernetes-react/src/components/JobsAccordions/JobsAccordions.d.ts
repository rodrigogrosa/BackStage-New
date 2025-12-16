import { ReactNode } from 'react';
import type { V1Job } from '@kubernetes/client-node';
/**
 *
 *
 * @public
 */
export type JobsAccordionsProps = {
    jobs: V1Job[];
    children?: ReactNode;
};
/**
 *
 *
 * @public
 */
export declare const JobsAccordions: ({ jobs }: JobsAccordionsProps) => import("react/jsx-runtime").JSX.Element;
