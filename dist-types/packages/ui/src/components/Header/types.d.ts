import { TabsProps } from 'react-aria-components';
import { TabMatchStrategy } from '../Tabs';
/**
 * Props for the main Header component.
 *
 * @public
 */
export interface HeaderProps {
    icon?: React.ReactNode;
    title?: string;
    titleLink?: string;
    customActions?: React.ReactNode;
    tabs?: HeaderTab[];
    onTabSelectionChange?: TabsProps['onSelectionChange'];
    className?: string;
}
/**
 * Represents a tab item in the header navigation.
 *
 * @public
 */
export interface HeaderTab {
    id: string;
    label: string;
    href: string;
    /**
     * Strategy for matching the current route to determine if this tab should be active.
     * - 'exact': Tab href must exactly match the current pathname (default)
     * - 'prefix': Tab is active if current pathname starts with tab href
     */
    matchStrategy?: TabMatchStrategy;
}
