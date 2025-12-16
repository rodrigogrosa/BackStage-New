import { TextFieldProps } from '@material-ui/core/TextField';
import { ReactNode } from 'react';
/**
 * Props for {@link SearchBarBase}.
 *
 * @public
 */
export type SearchBarBaseProps = Omit<TextFieldProps, 'onChange'> & {
    debounceTime?: number;
    clearButton?: boolean;
    onClear?: () => void;
    onSubmit?: () => void;
    onChange: (value: string) => void;
    endAdornment?: ReactNode;
};
/**
 * All search boxes exported by the search plugin are based on the <SearchBarBase />,
 * and this one is based on the <InputBase /> component from Material UI.
 * Recommended if you don't use Search Provider or Search Context.
 *
 * @public
 */
export declare const SearchBarBase: import("react").ForwardRefExoticComponent<Omit<SearchBarBaseProps, "ref"> & import("react").RefAttributes<unknown>>;
/**
 * Props for {@link SearchBar}.
 *
 * @public
 */
export type SearchBarProps = Partial<SearchBarBaseProps>;
/**
 * Recommended search bar when you use the Search Provider or Search Context.
 *
 * @public
 */
export declare const SearchBar: import("react").ForwardRefExoticComponent<Omit<Partial<SearchBarBaseProps>, "ref"> & import("react").RefAttributes<unknown>>;
