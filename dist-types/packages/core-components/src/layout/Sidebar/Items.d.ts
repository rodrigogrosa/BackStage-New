import { IconComponent } from '@backstage/core-plugin-api';
import { StyledComponentProps } from '@material-ui/core/styles/withStyles';
import { ComponentProps, ComponentType, CSSProperties, ReactNode, MouseEvent } from 'react';
import { NavLinkProps } from 'react-router-dom';
/** @public */
export type SidebarItemClassKey = 'root' | 'buttonItem' | 'closed' | 'open' | 'highlightable' | 'highlighted' | 'label' | 'iconContainer' | 'searchRoot' | 'searchField' | 'searchFieldHTMLInput' | 'searchContainer' | 'secondaryAction' | 'closedItemIcon' | 'submenuArrow' | 'expandButton' | 'arrows' | 'selected';
type SidebarItemBaseProps = {
    icon: IconComponent;
    text?: string;
    hasNotifications?: boolean;
    hasSubmenu?: boolean;
    disableHighlight?: boolean;
    className?: string;
    noTrack?: boolean;
    onClick?: (ev: MouseEvent) => void;
};
type SidebarItemButtonProps = SidebarItemBaseProps & {
    onClick: (ev: MouseEvent) => void;
    children?: ReactNode;
};
type SidebarItemLinkProps = SidebarItemBaseProps & {
    to: string;
    onClick?: (ev: MouseEvent) => void;
} & NavLinkProps;
type SidebarItemWithSubmenuProps = SidebarItemBaseProps & {
    to?: string;
    onClick?: (ev: MouseEvent) => void;
    children: ReactNode;
};
/**
 * SidebarItem with 'to' property will be a clickable link.
 * SidebarItem with 'onClick' property and without 'to' property will be a clickable button.
 * SidebarItem which wraps a SidebarSubmenu will be a clickable button which opens a submenu.
 */
type SidebarItemProps = SidebarItemLinkProps | SidebarItemButtonProps | SidebarItemWithSubmenuProps;
export declare const WorkaroundNavLink: import("react").ForwardRefExoticComponent<NavLinkProps & {
    children?: ReactNode;
    activeStyle?: CSSProperties;
    activeClassName?: string;
} & import("react").RefAttributes<HTMLAnchorElement>>;
/**
 * Creates a `SidebarItem`
 *
 * @remarks
 * If children contain a `SidebarSubmenu` component the `SidebarItem` will have a expandable submenu
 */
export declare const SidebarItem: (props: SidebarItemProps) => JSX.Element;
type SidebarSearchFieldProps = {
    onSearch: (input: string) => void;
    to?: string;
    icon?: IconComponent;
};
export declare function SidebarSearchField(props: SidebarSearchFieldProps): import("react/jsx-runtime").JSX.Element;
export type SidebarSpaceClassKey = 'root';
export declare const SidebarSpace: ComponentType<ComponentProps<"div"> & StyledComponentProps<"root">>;
export type SidebarSpacerClassKey = 'root';
export declare const SidebarSpacer: ComponentType<ComponentProps<"div"> & StyledComponentProps<"root">>;
export type SidebarDividerClassKey = 'root';
export declare const SidebarDivider: ComponentType<ComponentProps<"hr"> & StyledComponentProps<"root">>;
export declare const SidebarScrollWrapper: ComponentType<ComponentProps<"div"> & StyledComponentProps<"root">>;
/**
 * A button which allows you to expand the sidebar when clicked.
 *
 * @remarks
 * Use optionally to replace sidebar's expand-on-hover feature with expand-on-click.
 *
 * If you are using this you might want to set the `disableExpandOnHover` of the `Sidebar` to `true`.
 *
 * @public
 */
export declare const SidebarExpandButton: () => import("react/jsx-runtime").JSX.Element | null;
export {};
