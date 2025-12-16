import { TaskStep } from '@backstage/plugin-scaffolder-common';
import { ScaffolderStep } from '@backstage/plugin-scaffolder-react';
/**
 * Props for the TaskSteps component
 *
 * @alpha
 */
export interface TaskStepsProps {
    steps: (TaskStep & ScaffolderStep)[];
    activeStep?: number;
    isComplete?: boolean;
    isError?: boolean;
}
/**
 * The visual stepper of the task event stream
 *
 * @alpha
 */
export declare const TaskSteps: (props: TaskStepsProps) => import("react/jsx-runtime").JSX.Element;
