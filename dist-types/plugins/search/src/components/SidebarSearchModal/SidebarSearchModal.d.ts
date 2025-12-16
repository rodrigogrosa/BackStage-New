import { IconComponent } from '@backstage/core-plugin-api';
import { SearchModalProps } from '../SearchModal';
/**
 * Props for {@link SidebarSearchModal}.
 *
 * @public
 */
export type SidebarSearchModalProps = Pick<SearchModalProps, 'children' | 'resultItemComponents'> & {
    icon?: IconComponent;
};
export declare const SidebarSearchModal: (props: SidebarSearchModalProps) => import("react/jsx-runtime").JSX.Element;
