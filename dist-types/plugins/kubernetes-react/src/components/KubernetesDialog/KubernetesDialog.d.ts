import { ReactNode } from 'react';
export interface KubernetesDialogProps {
    buttonAriaLabel: string;
    buttonIcon: ReactNode;
    buttonText: string;
    children?: ReactNode;
    disabled?: boolean;
    title: string;
}
/**
 * Dialog component for use in the Kubernetes plugin
 *
 * @public
 */
export declare const KubernetesDialog: ({ buttonAriaLabel, buttonIcon, buttonText, children, disabled, title, }: KubernetesDialogProps) => import("react/jsx-runtime").JSX.Element;
