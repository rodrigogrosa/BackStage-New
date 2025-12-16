type TabType = {
    label: string;
    Component: () => JSX.Element;
};
export declare const ComponentTabs: (props: {
    title: string;
    tabs: TabType[];
}) => import("react/jsx-runtime").JSX.Element;
export {};
