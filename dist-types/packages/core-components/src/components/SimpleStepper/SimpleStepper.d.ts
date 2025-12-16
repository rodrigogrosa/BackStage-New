import { PropsWithChildren } from 'react';
type InternalState = {
    stepperLength: number;
    stepIndex: number;
    setStepIndex: any;
    stepHistory: number[];
    setStepHistory: any;
    onStepChange?: (prevIndex: number, nextIndex: number) => void;
};
export declare const VerticalStepperContext: import("react").Context<InternalState>;
export interface StepperProps {
    elevated?: boolean;
    onStepChange?: (prevIndex: number, nextIndex: number) => void;
    activeStep?: number;
}
export declare function SimpleStepper(props: PropsWithChildren<StepperProps>): import("react/jsx-runtime").JSX.Element;
export {};
