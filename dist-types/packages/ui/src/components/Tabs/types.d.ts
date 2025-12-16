import type { TabsProps as AriaTabsProps, TabListProps as AriaTabListProps, TabPanelProps as AriaTabPanelProps, TabProps as AriaTabProps } from 'react-aria-components';
/**
 * Strategies for matching the current route to determine which tab should be active.
 *
 * @public
 */
export type TabMatchStrategy = 'exact' | 'prefix';
/**
 * Props for the Tabs component.
 *
 * @public
 */
export interface TabsProps extends AriaTabsProps {
}
/**
 * Props for the TabList component.
 *
 * @public
 */
export interface TabListProps extends Omit<AriaTabListProps<object>, 'items'> {
}
/**
 * Props for the Tab component.
 *
 * @public
 */
export interface TabProps extends AriaTabProps {
    /**
     * Strategy for matching the current route to determine if this tab should be active.
     * - 'exact': Tab href must exactly match the current pathname (default)
     * - 'prefix': Tab is active if current pathname starts with tab href
     */
    matchStrategy?: 'exact' | 'prefix';
}
/**
 * Props for the TabPanel component.
 *
 * @public
 */
export interface TabPanelProps extends AriaTabPanelProps {
}
