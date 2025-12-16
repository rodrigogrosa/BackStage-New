import { ReactNode } from 'react';
/** @public */
export type SidebarSubmenuClassKey = 'root' | 'drawer' | 'drawerOpen' | 'title';
/**
 * Holds a title for text Header of a sidebar submenu and children
 * components to be rendered inside SidebarSubmenu
 *
 * @public
 */
export type SidebarSubmenuProps = {
    title?: string;
    children: ReactNode;
};
/**
 * Used inside SidebarItem to display an expandable Submenu
 *
 * @public
 */
export declare const SidebarSubmenu: (props: SidebarSubmenuProps) => import("react/jsx-runtime").JSX.Element;
