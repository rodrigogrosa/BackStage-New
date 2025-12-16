import { ReactNode, MouseEventHandler } from 'react';
export type IconLinkVerticalProps = {
    color?: 'primary' | 'secondary';
    disabled?: boolean;
    href?: string;
    icon?: ReactNode;
    label: string;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
    title?: string;
};
/** @public */
export type IconLinkVerticalClassKey = 'link' | 'disabled' | 'primary' | 'secondary' | 'label';
/** @public */
export declare function IconLinkVertical({ color, disabled, href, icon, label, onClick, title, }: IconLinkVerticalProps): import("react/jsx-runtime").JSX.Element;
