import { SelectComponent as Select, SelectProps } from './Select';
declare const _default: {
    title: string;
    component: typeof Select;
};
export default _default;
export declare const Default: () => import("react/jsx-runtime").JSX.Element;
export declare const Multiple: () => import("react/jsx-runtime").JSX.Element;
export declare const Disabled: {
    (args: SelectProps): import("react/jsx-runtime").JSX.Element;
    args: {
        placeholder: string;
        label: string;
        items: {
            label: string;
            value: string;
        }[];
        disabled: boolean;
    };
};
export declare const Selected: {
    (args: SelectProps): import("react/jsx-runtime").JSX.Element;
    args: {
        placeholder: string;
        label: string;
        items: {
            label: string;
            value: string;
        }[];
        disabled: boolean;
        selected: string;
    };
};
export declare const Native: {
    (args: SelectProps): import("react/jsx-runtime").JSX.Element;
    args: {
        placeholder: string;
        label: string;
        items: {
            label: string;
            value: string;
        }[];
        disabled: boolean;
        selected: string;
        native: boolean;
    };
};
export declare const MarginDense: {
    (args: SelectProps): import("react/jsx-runtime").JSX.Element;
    args: {
        placeholder: string;
        label: string;
        items: {
            label: string;
            value: string;
        }[];
        disabled: boolean;
        selected: string;
        margin: string;
    };
};
