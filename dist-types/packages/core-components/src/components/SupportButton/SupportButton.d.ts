import { ReactNode } from 'react';
import { SupportItem } from '../../hooks';
type SupportButtonProps = {
    title?: string;
    items?: SupportItem[];
    children?: ReactNode;
};
export type SupportButtonClassKey = 'popoverList';
export declare function SupportButton(props: SupportButtonProps): import("react/jsx-runtime").JSX.Element | null;
export {};
