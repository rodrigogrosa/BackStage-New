import { JSX } from 'react';
import { ListItemProps } from '@material-ui/core/ListItem';
import { SearchDocument, SearchResult } from '@backstage/plugin-search-common';
/** @alpha */
export type BaseSearchResultListItemProps<T = {}> = T & {
    rank?: number;
    result?: SearchDocument;
    icon?: JSX.Element;
} & Omit<ListItemProps, 'button'>;
/** @alpha */
export type SearchResultItemExtensionComponent = <P extends BaseSearchResultListItemProps>(props: P) => JSX.Element | null;
/** @alpha */
export type SearchResultItemExtensionPredicate = (result: SearchResult) => boolean;
/** @alpha */
export declare const searchResultListItemDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
    predicate?: SearchResultItemExtensionPredicate;
    component: SearchResultItemExtensionComponent;
    icon?: JSX.Element;
}, "search.search-result-list-item.item", {}>;
/** @alpha */
export declare const searchResultTypeDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
    value: string;
    name: string;
    icon: JSX.Element;
}, "search.filters.result-types.type", {}>;
/** @alpha */
export type SearchFilterExtensionComponentProps = {
    className: string;
};
/** @alpha */
export type SearchFilterExtensionComponent = (props: SearchFilterExtensionComponentProps) => JSX.Element;
/** @alpha */
export declare const searchFilterDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
    component: SearchFilterExtensionComponent;
}, "search.filters.filter", {}>;
