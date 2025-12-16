import { AutocompleteProps } from '@material-ui/lab/Autocomplete';
import { SearchBarProps } from '../SearchBar';
/**
 * Props for {@link SearchAutocomplete}.
 *
 * @public
 */
export type SearchAutocompleteProps<Option> = Omit<AutocompleteProps<Option, undefined, undefined, boolean>, 'renderInput' | 'disableClearable' | 'multiple'> & {
    'data-testid'?: string;
    inputPlaceholder?: SearchBarProps['placeholder'];
    inputDebounceTime?: SearchBarProps['debounceTime'];
};
/**
 * Type for {@link SearchAutocomplete}.
 *
 * @public
 */
export type SearchAutocompleteComponent = <Option>(props: SearchAutocompleteProps<Option>) => JSX.Element;
/**
 * Recommended search autocomplete when you use the Search Provider or Search Context.
 *
 * @public
 */
export declare const SearchAutocomplete: SearchAutocompleteComponent;
