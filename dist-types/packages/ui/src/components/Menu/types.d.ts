import type { MenuTriggerProps as RAMenuTriggerProps, MenuItemProps as RAMenuItemProps, MenuProps as RAMenuProps, MenuSectionProps as RAMenuSectionProps, SeparatorProps as RAMenuSeparatorProps, SubmenuTriggerProps as RAMenuSubmenuTriggerProps, ListBoxProps as RAListBoxProps, ListBoxItemProps as RAListBoxItemProps, PopoverProps as RAPopoverProps } from 'react-aria-components';
/** @public */
export interface MenuTriggerProps extends RAMenuTriggerProps {
}
/** @public */
export interface SubmenuTriggerProps extends RAMenuSubmenuTriggerProps {
}
/** @public */
export interface MenuProps<T> extends RAMenuProps<T>, Omit<RAMenuProps<T>, 'children'> {
    placement?: RAPopoverProps['placement'];
    virtualized?: boolean;
    maxWidth?: string;
    maxHeight?: string;
}
/** @public */
export interface MenuListBoxProps<T> extends RAListBoxProps<T>, Omit<RAListBoxProps<T>, 'children'> {
    placement?: RAPopoverProps['placement'];
    virtualized?: boolean;
    maxWidth?: string;
    maxHeight?: string;
}
/** @public */
export interface MenuAutocompleteProps<T> extends RAMenuProps<T>, Omit<RAMenuProps<T>, 'children'> {
    placeholder?: string;
    placement?: RAPopoverProps['placement'];
    virtualized?: boolean;
    maxWidth?: string;
    maxHeight?: string;
}
/** @public */
export interface MenuAutocompleteListBoxProps<T> extends RAListBoxProps<T>, Omit<RAListBoxProps<T>, 'children'> {
    placeholder?: string;
    placement?: RAPopoverProps['placement'];
    virtualized?: boolean;
    maxWidth?: string;
    maxHeight?: string;
}
/** @public */
export interface MenuItemProps extends RAMenuItemProps, Omit<RAMenuItemProps, 'children'> {
    iconStart?: React.ReactNode;
    children: React.ReactNode;
    color?: 'primary' | 'danger';
}
/** @public */
export interface MenuListBoxItemProps extends RAListBoxItemProps, Omit<RAListBoxItemProps, 'children'> {
    children: React.ReactNode;
}
/** @public */
export interface MenuSectionProps<T> extends RAMenuSectionProps<T>, Omit<RAMenuSectionProps<T>, 'children'> {
    title: string;
    children: React.ReactNode;
}
/** @public */
export interface MenuSeparatorProps extends RAMenuSeparatorProps {
}
