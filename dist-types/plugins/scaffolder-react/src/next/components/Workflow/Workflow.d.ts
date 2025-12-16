import { ReviewStepProps } from '@backstage/plugin-scaffolder-react';
import { ComponentType } from 'react';
import { type StepperProps } from '../Stepper/Stepper';
/**
 * @alpha
 */
export type WorkflowProps = {
    title?: string;
    description?: string;
    namespace: string;
    templateName: string;
    components?: {
        ReviewStepComponent?: ComponentType<ReviewStepProps>;
    };
    onError(error: Error | undefined): JSX.Element | null;
} & Pick<StepperProps, 'extensions' | 'formProps' | 'components' | 'onCreate' | 'initialState' | 'layouts'>;
/**
 * @alpha
 */
export declare const Workflow: (workflowProps: WorkflowProps) => JSX.Element | null;
/**
 * @alpha
 */
export declare const EmbeddableWorkflow: (props: WorkflowProps) => import("react/jsx-runtime").JSX.Element;
