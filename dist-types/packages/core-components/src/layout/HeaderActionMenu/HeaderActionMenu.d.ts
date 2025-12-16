import { MouseEvent, ReactElement } from 'react';
import { ListItemTextProps } from '@material-ui/core/ListItemText';
/**
 * @public
 */
export type HeaderActionMenuItem = {
    label?: ListItemTextProps['primary'];
    secondaryLabel?: ListItemTextProps['secondary'];
    icon?: ReactElement;
    disabled?: boolean;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
};
/**
 * @public
 */
export type HeaderActionMenuProps = {
    actionItems: HeaderActionMenuItem[];
};
/**
 * @public
 */
export declare function HeaderActionMenu(props: HeaderActionMenuProps): import("react/jsx-runtime").JSX.Element;
