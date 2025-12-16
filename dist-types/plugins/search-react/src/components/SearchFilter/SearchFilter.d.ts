import { ReactElement } from 'react';
import { SearchAutocompleteFilterProps } from './SearchFilter.Autocomplete';
import { FilterValue } from './types';
/**
 * @public
 */
export type SearchFilterComponentProps = {
    className?: string;
    name: string;
    label?: string;
    /**
     * Either an array of values directly, or an async function to return a list
     * of values to be used in the filter. In the autocomplete filter, the last
     * input value is provided as an input to allow values to be filtered. This
     * function is debounced and values cached.
     */
    values?: FilterValue[] | ((partial: string) => Promise<FilterValue[]>);
    defaultValue?: string[] | string | null;
    /**
     * Debounce time in milliseconds, used when values is an async callback.
     * Defaults to 250ms.
     */
    valuesDebounceMs?: number;
};
/**
 * @public
 */
export type SearchFilterWrapperProps = SearchFilterComponentProps & {
    component: (props: SearchFilterComponentProps) => ReactElement;
    debug?: boolean;
};
/**
 * @public
 */
export declare const CheckboxFilter: (props: SearchFilterComponentProps) => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
export declare const SelectFilter: (props: SearchFilterComponentProps) => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
declare const SearchFilter: {
    (props: SearchFilterWrapperProps): import("react/jsx-runtime").JSX.Element;
    Checkbox(props: Omit<SearchFilterWrapperProps, "component"> & SearchFilterComponentProps): import("react/jsx-runtime").JSX.Element;
    Select(props: Omit<SearchFilterWrapperProps, "component"> & SearchFilterComponentProps): import("react/jsx-runtime").JSX.Element;
    Autocomplete(props: SearchAutocompleteFilterProps): import("react/jsx-runtime").JSX.Element;
};
export { SearchFilter };
