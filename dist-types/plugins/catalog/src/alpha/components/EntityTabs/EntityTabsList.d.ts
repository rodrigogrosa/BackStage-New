/** @public */
export type HeaderTabsClassKey = 'tabsWrapper' | 'defaultTab' | 'selected' | 'tabRoot';
type Tab = {
    id: string;
    label: string;
    path: string;
    group: string;
};
type EntityTabsListProps = {
    tabs: Tab[];
    selectedIndex?: number;
    onChange?: (index: number) => void;
};
export declare function EntityTabsList(props: EntityTabsListProps): import("react/jsx-runtime").JSX.Element;
export {};
