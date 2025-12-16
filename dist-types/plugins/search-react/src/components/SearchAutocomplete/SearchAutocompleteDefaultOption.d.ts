import { ReactNode } from 'react';
import { ListItemTextProps } from '@material-ui/core/ListItemText';
/**
 * Props for {@link SearchAutocompleteDefaultOption}.
 *
 * @public
 */
export type SearchAutocompleteDefaultOptionProps = {
    icon?: ReactNode;
    primaryText: ListItemTextProps['primary'];
    primaryTextTypographyProps?: ListItemTextProps['primaryTypographyProps'];
    secondaryText?: ListItemTextProps['secondary'];
    secondaryTextTypographyProps?: ListItemTextProps['secondaryTypographyProps'];
    disableTextTypography?: ListItemTextProps['disableTypography'];
};
/**
 * A default search autocomplete option component.
 *
 * @public
 */
export declare const SearchAutocompleteDefaultOption: (props: SearchAutocompleteDefaultOptionProps) => import("react/jsx-runtime").JSX.Element;
