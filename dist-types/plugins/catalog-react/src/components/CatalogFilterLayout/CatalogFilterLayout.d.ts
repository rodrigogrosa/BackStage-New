import { ReactNode } from 'react';
/** @public */
export declare const Filters: (props: {
    children: ReactNode;
    options?: {
        drawerBreakpoint?: "xs" | "sm" | "md" | "lg" | "xl" | number;
        drawerAnchor?: "left" | "right" | "top" | "bottom";
    };
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const Content: (props: {
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
/** @public */
export declare const CatalogFilterLayout: {
    (props: {
        children: ReactNode;
    }): import("react/jsx-runtime").JSX.Element;
    Filters: (props: {
        children: ReactNode;
        options?: {
            drawerBreakpoint?: "xs" | "sm" | "md" | "lg" | "xl" | number;
            drawerAnchor?: "left" | "right" | "top" | "bottom";
        };
    }) => import("react/jsx-runtime").JSX.Element;
    Content: (props: {
        children: ReactNode;
    }) => import("react/jsx-runtime").JSX.Element;
};
