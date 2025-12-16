import { HeaderTabs } from './HeaderTabs';
declare const _default: {
    title: string;
    component: typeof HeaderTabs;
};
export default _default;
export declare const SingleTab: {
    (args: any): import("react/jsx-runtime").JSX.Element;
    args: {
        tabs: {
            id: string;
            label: string;
        }[];
    };
};
export declare const MultipleTabs: {
    (args: any): import("react/jsx-runtime").JSX.Element;
    args: {
        tabs: {
            id: string;
            label: string;
        }[];
    };
};
export declare const SelectedTab: {
    (args: any): import("react/jsx-runtime").JSX.Element;
    args: {
        tabs: {
            id: string;
            label: string;
        }[];
        selectedIndex: number;
    };
};
