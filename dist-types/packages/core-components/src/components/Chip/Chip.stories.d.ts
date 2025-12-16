import { ChipProps } from '@material-ui/core/Chip';
declare const _default: {
    title: string;
    component: import("@material-ui/core/OverridableComponent").OverridableComponent<import("@material-ui/core").ChipTypeMap<{}, "div">>;
    argTypes: {
        size: {
            options: string[];
            control: {
                type: string;
            };
        };
        variant: {
            options: string[];
            control: {
                type: string;
            };
        };
        icon: {
            options: string[];
            mapping: {
                AddIcon: import("react/jsx-runtime").JSX.Element;
                WarningIcon: import("react/jsx-runtime").JSX.Element;
                EditIcon: import("react/jsx-runtime").JSX.Element;
                None: null;
            };
            control: {
                type: string;
            };
        };
    };
};
export default _default;
export declare const Default: {
    (args: ChipProps): import("react/jsx-runtime").JSX.Element;
    args: {
        label: string;
        size: string;
        variant: string;
        icon: string;
    };
};
export declare const Deletable: {
    (args: ChipProps): import("react/jsx-runtime").JSX.Element;
    args: {
        label: string;
        size: string;
        variant: string;
        icon: string;
    };
};
