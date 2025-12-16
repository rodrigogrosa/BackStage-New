import { ReactNode } from 'react';
import { IndexableDocument, ResultHighlight } from '@backstage/plugin-search-common';
/** @public */
export type CatalogSearchResultListItemClassKey = 'item' | 'flexContainer' | 'itemText';
/**
 * Props for {@link CatalogSearchResultListItem}.
 *
 * @public
 */
export interface CatalogSearchResultListItemProps {
    icon?: ReactNode | ((result: IndexableDocument) => ReactNode);
    result?: IndexableDocument;
    highlight?: ResultHighlight;
    rank?: number;
    lineClamp?: number;
}
/** @public */
export declare function CatalogSearchResultListItem(props: CatalogSearchResultListItemProps): import("react/jsx-runtime").JSX.Element | null;
