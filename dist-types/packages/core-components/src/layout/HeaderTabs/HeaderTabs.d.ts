import { TabProps } from '@material-ui/core/Tab';
import { ElementType } from 'react';
/** @public */
export type HeaderTabsClassKey = 'tabsWrapper' | 'defaultTab' | 'selected' | 'tabRoot';
export type Tab = {
    id: string;
    label: string;
    tabProps?: TabProps<ElementType, {
        component?: ElementType;
    }>;
};
type HeaderTabsProps = {
    tabs: Tab[];
    onChange?: (index: number) => void;
    selectedIndex?: number;
};
/**
 * Horizontal Tabs component
 *
 * @public
 *
 */
export declare function HeaderTabs(props: HeaderTabsProps): import("react/jsx-runtime").JSX.Element;
export {};
