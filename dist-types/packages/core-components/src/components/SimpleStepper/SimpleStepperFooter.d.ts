import { PropsWithChildren, ReactNode } from 'react';
import { StepActions } from './types';
export type SimpleStepperFooterClassKey = 'root';
interface CommonBtnProps {
    text?: string;
    handleClick?: () => void;
    stepIndex: number;
}
interface RestartBtnProps extends CommonBtnProps {
}
export declare const RestartBtn: ({ text, handleClick }: RestartBtnProps) => import("react/jsx-runtime").JSX.Element;
export type SimpleStepperFooterProps = {
    actions?: StepActions;
    children?: ReactNode;
};
export declare const SimpleStepperFooter: ({ actions, children, }: PropsWithChildren<SimpleStepperFooterProps>) => import("react/jsx-runtime").JSX.Element;
export {};
