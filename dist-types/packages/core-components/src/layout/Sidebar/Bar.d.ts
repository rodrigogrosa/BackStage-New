import { ReactNode } from 'react';
import { SidebarOptions, SubmenuOptions } from './config';
/** @public */
export type SidebarClassKey = 'drawer' | 'drawerOpen';
/** @public */
export type SidebarProps = {
    openDelayMs?: number;
    closeDelayMs?: number;
    sidebarOptions?: SidebarOptions;
    submenuOptions?: SubmenuOptions;
    disableExpandOnHover?: boolean;
    children?: ReactNode;
};
export type DesktopSidebarProps = {
    openDelayMs?: number;
    closeDelayMs?: number;
    disableExpandOnHover?: boolean;
    children?: ReactNode;
};
/**
 * Passing children into the desktop or mobile sidebar depending on the context
 *
 * @public
 */
export declare const Sidebar: (props: SidebarProps) => import("react/jsx-runtime").JSX.Element;
