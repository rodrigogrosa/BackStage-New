import { ComponentType, PropsWithChildren } from 'react';
import { SearchResultGroup } from './SearchResultGroup';
declare const _default: {
    title: string;
    component: typeof SearchResultGroup;
    decorators: ((Story: ComponentType<PropsWithChildren<{}>>) => import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>)[];
};
export default _default;
export declare const Default: () => import("react/jsx-runtime").JSX.Element;
export declare const WithQuery: () => import("react/jsx-runtime").JSX.Element;
export declare const Loading: () => import("react/jsx-runtime").JSX.Element;
export declare const WithError: () => import("react/jsx-runtime").JSX.Element;
export declare const WithCustomTitle: () => import("react/jsx-runtime").JSX.Element;
export declare const WithCustomLink: () => import("react/jsx-runtime").JSX.Element;
export declare const WithFilters: () => import("react/jsx-runtime").JSX.Element;
export declare const WithDefaultNoResultsComponent: () => import("react/jsx-runtime").JSX.Element;
export declare const WithCustomNoResultsComponent: () => import("react/jsx-runtime").JSX.Element;
export declare const WithCustomResultItem: () => import("react/jsx-runtime").JSX.Element;
export declare const WithResultItemExtensions: () => import("react/jsx-runtime").JSX.Element;
