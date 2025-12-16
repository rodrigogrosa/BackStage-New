import { ComponentType, PropsWithChildren } from 'react';
declare const _default: {
    title: string;
    component: import("react").ForwardRefExoticComponent<Omit<Partial<import("./SearchBar").SearchBarBaseProps>, "ref"> & import("react").RefAttributes<unknown>>;
    loaders: (() => Promise<{
        component: import("react").ForwardRefExoticComponent<Omit<Partial<import("./SearchBar").SearchBarBaseProps>, "ref"> & import("react").RefAttributes<unknown>>;
    }>)[];
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>)[];
};
export default _default;
export declare const Default: () => import("react/jsx-runtime").JSX.Element;
export declare const CustomPlaceholder: () => import("react/jsx-runtime").JSX.Element;
export declare const CustomLabel: () => import("react/jsx-runtime").JSX.Element;
export declare const Focused: () => import("react/jsx-runtime").JSX.Element;
export declare const WithoutClearButton: () => import("react/jsx-runtime").JSX.Element;
export declare const CustomStyles: () => import("react/jsx-runtime").JSX.Element;
