import { SearchFilterComponentProps } from './SearchFilter';
/**
 * @public
 */
export type SearchAutocompleteFilterProps = SearchFilterComponentProps & {
    filterSelectedOptions?: boolean;
    limitTags?: number;
    multiple?: boolean;
};
/**
 * @public
 */
export declare const AutocompleteFilter: (props: SearchAutocompleteFilterProps) => import("react/jsx-runtime").JSX.Element;
