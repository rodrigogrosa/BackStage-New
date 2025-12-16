import { ComponentType, PropsWithChildren } from 'react';
declare const _default: {
    title: string;
    component: {
        (props: import("./SearchFilter").SearchFilterWrapperProps): import("react/jsx-runtime").JSX.Element;
        Checkbox(props: Omit<import("./SearchFilter").SearchFilterWrapperProps, "component"> & import("./SearchFilter").SearchFilterComponentProps): import("react/jsx-runtime").JSX.Element;
        Select(props: Omit<import("./SearchFilter").SearchFilterWrapperProps, "component"> & import("./SearchFilter").SearchFilterComponentProps): import("react/jsx-runtime").JSX.Element;
        Autocomplete(props: import("./SearchFilter.Autocomplete").SearchAutocompleteFilterProps): import("react/jsx-runtime").JSX.Element;
    };
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react/jsx-runtime").JSX.Element)[];
};
export default _default;
export declare const CheckBoxFilter: () => import("react/jsx-runtime").JSX.Element;
export declare const SelectFilter: () => import("react/jsx-runtime").JSX.Element;
export declare const AsyncSelectFilter: () => import("react/jsx-runtime").JSX.Element;
export declare const Autocomplete: () => import("react/jsx-runtime").JSX.Element;
export declare const MultiSelectAutocomplete: () => import("react/jsx-runtime").JSX.Element;
export declare const AsyncMultiSelectAutocomplete: () => import("react/jsx-runtime").JSX.Element;
