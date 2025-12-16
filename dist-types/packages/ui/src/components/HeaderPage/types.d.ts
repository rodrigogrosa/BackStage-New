import type { HeaderTab } from '../Header/types';
/**
 * Props for the main HeaderPage component.
 *
 * @public
 */
export interface HeaderPageProps {
    title?: string;
    customActions?: React.ReactNode;
    tabs?: HeaderTab[];
    breadcrumbs?: HeaderPageBreadcrumb[];
    className?: string;
}
/**
 * Represents a breadcrumb item in the header.
 *
 * @public
 */
export interface HeaderPageBreadcrumb {
    label: string;
    href: string;
}
