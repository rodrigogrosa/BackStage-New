import { SimpleStepper, StepperProps } from './SimpleStepper';
declare const _default: {
    title: string;
    component: typeof SimpleStepper;
};
export default _default;
export declare const Default: {
    (args: StepperProps): import("react/jsx-runtime").JSX.Element;
    args: {
        elevated: boolean;
        activeStep: number;
    };
};
export declare const ConditionalButtons: {
    (args: StepperProps): import("react/jsx-runtime").JSX.Element;
    args: {
        elevated: boolean;
        activeStep: number;
    };
};
export declare const CompletionStep: {
    (args: StepperProps): import("react/jsx-runtime").JSX.Element;
    args: {
        elevated: boolean;
        activeStep: number;
    };
};
export declare const OptionalStep: (args: StepperProps) => import("react/jsx-runtime").JSX.Element;
