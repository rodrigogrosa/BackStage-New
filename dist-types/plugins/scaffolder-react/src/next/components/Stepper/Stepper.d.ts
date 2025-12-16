import { FieldExtensionOptions, FormProps, LayoutOptions, ReviewStepProps, TemplateParameterSchema } from '@backstage/plugin-scaffolder-react';
import { JsonValue } from '@backstage/types';
import { ComponentType, type ReactNode } from 'react';
import { type ReviewStateProps } from '../ReviewState';
/** @alpha */
export type BackstageTemplateStepperClassKey = 'backButton' | 'footer' | 'formWrapper';
/**
 * The Props for {@link Stepper} component
 * @alpha
 */
export type StepperProps = {
    manifest: TemplateParameterSchema;
    extensions: FieldExtensionOptions<any, any>[];
    /**
     * @deprecated This was only ever used for analytics tracking purposes, which
     * is now handled in the `<Workflow />` component. Passing it in will have no
     * effect.
     */
    templateName?: string;
    formProps?: FormProps;
    initialState?: Record<string, JsonValue>;
    onCreate: (values: Record<string, JsonValue>) => Promise<void>;
    components?: {
        ReviewStepComponent?: ComponentType<ReviewStepProps>;
        ReviewStateComponent?: (props: ReviewStateProps) => JSX.Element;
        backButtonText?: ReactNode;
        createButtonText?: ReactNode;
        reviewButtonText?: ReactNode;
    };
    layouts?: LayoutOptions[];
};
/**
 * The `Stepper` component is the Wizard that is rendered when a user selects a template
 * @alpha
 */
export declare const Stepper: (stepperProps: StepperProps) => import("react/jsx-runtime").JSX.Element;
