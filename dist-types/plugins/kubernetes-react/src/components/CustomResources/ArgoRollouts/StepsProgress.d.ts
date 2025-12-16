import { ReactNode } from 'react';
import { ArgoRolloutCanaryStep } from './types';
interface StepsProgressProps {
    currentStepIndex: number;
    aborted: boolean;
    steps: ArgoRolloutCanaryStep[];
    children?: ReactNode;
}
export declare const StepsProgress: ({ currentStepIndex, aborted, steps, }: StepsProgressProps) => import("react/jsx-runtime").JSX.Element;
export {};
