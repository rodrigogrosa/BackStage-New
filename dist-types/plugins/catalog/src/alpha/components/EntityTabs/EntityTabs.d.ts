type SubRoute = {
    group: string;
    path: string;
    title: string;
    children: JSX.Element;
};
export declare function useSelectedSubRoute(subRoutes: SubRoute[]): {
    index: number;
    route?: SubRoute;
    element?: JSX.Element;
};
type EntityTabsProps = {
    routes: SubRoute[];
};
export declare function EntityTabs(props: EntityTabsProps): import("react/jsx-runtime").JSX.Element;
export {};
