import { SelectProps } from '../Select/Select';
export type TableFiltersClassKey = 'root' | 'value' | 'heder' | 'filters';
export type Without<T, K> = Pick<T, Exclude<keyof T, K>>;
export type Filter = {
    type: 'select' | 'multiple-select';
    element: Without<SelectProps, 'onChange'>;
};
export type SelectedFilters = {
    [key: string]: string | string[];
};
type Props = {
    filters: Filter[];
    selectedFilters?: SelectedFilters;
    onChangeFilters: (arg: any) => any;
};
export declare const Filters: (props: Props) => import("react/jsx-runtime").JSX.Element;
export {};
