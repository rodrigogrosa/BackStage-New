import { TypographyProps } from '@material-ui/core/Typography';
import { OutlinedTextFieldProps } from '@material-ui/core/TextField';
import { AutocompleteProps } from '@material-ui/lab/Autocomplete';
/**
 * Props for {@link CatalogAutocomplete}
 *
 * @public
 */
export type CatalogAutocompleteProps<T, Multiple extends boolean | undefined = undefined, DisableClearable extends boolean | undefined = undefined, FreeSolo extends boolean | undefined = undefined> = Omit<AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>, 'PopperComponent' | 'PaperComponent' | 'popupIcon' | 'renderInput'> & {
    name: string;
    label?: string;
    LabelProps?: TypographyProps<'label'>;
    TextFieldProps?: Omit<OutlinedTextFieldProps, 'variant'>;
    renderInput?: AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>['renderInput'];
};
/** @public */
export declare function CatalogAutocomplete<T, Multiple extends boolean | undefined = undefined, DisableClearable extends boolean | undefined = undefined, FreeSolo extends boolean | undefined = undefined>(props: CatalogAutocompleteProps<T, Multiple, DisableClearable, FreeSolo>): import("react/jsx-runtime").JSX.Element;
