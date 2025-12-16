import { ReactNode } from 'react';
import { ResultHighlight, SearchDocument } from '@backstage/plugin-search-common';
/**
 * Props for {@link DefaultResultListItem}
 *
 * @public
 */
export type DefaultResultListItemProps = {
    icon?: ReactNode;
    secondaryAction?: ReactNode;
    result?: SearchDocument;
    highlight?: ResultHighlight;
    rank?: number;
    lineClamp?: number;
    toggleModal?: () => void;
};
/**
 * A default result list item.
 *
 * @public
 */
export declare const DefaultResultListItemComponent: ({ result, highlight, icon, secondaryAction, lineClamp, }: DefaultResultListItemProps) => import("react/jsx-runtime").JSX.Element | null;
/**
 * @public
 */
declare const HigherOrderDefaultResultListItem: (props: DefaultResultListItemProps) => import("react/jsx-runtime").JSX.Element;
export { HigherOrderDefaultResultListItem as DefaultResultListItem };
