import { ReactNode, PropsWithChildren } from 'react';
import { Extension } from '@backstage/core-plugin-api';
import { SearchDocument, SearchResult } from '@backstage/plugin-search-common';
import { ListProps } from '@material-ui/core/List';
import { ListItemProps } from '@material-ui/core/ListItem';
/**
 * @public
 * Extends props for any search result list item extension
 */
export type SearchResultListItemExtensionProps<Props extends {} = {}> = Props & PropsWithChildren<{
    rank?: number;
    result?: SearchDocument;
    noTrack?: boolean;
} & Omit<ListItemProps, 'button'>>;
/**
 * @public
 * Options for {@link createSearchResultListItemExtension}.
 */
export type SearchResultListItemExtensionOptions<Component extends (props: any) => JSX.Element | null> = {
    /**
     * The extension name.
     */
    name: string;
    /**
     * The extension component.
     */
    component: () => Promise<Component>;
    /**
     * When an extension defines a predicate, it returns true if the result should be rendered by that extension.
     * Defaults to a predicate that returns true, which means it renders all sorts of results.
     */
    predicate?: (result: SearchResult) => boolean;
};
/**
 * @public
 * Creates a search result item extension.
 * @param options - The extension options, see {@link SearchResultListItemExtensionOptions} for more details.
 */
export declare const createSearchResultListItemExtension: <Component extends (props: any) => JSX.Element | null>(options: SearchResultListItemExtensionOptions<Component>) => Extension<Component>;
/**
 * @public
 * Returns a function that renders a result using extensions.
 */
export declare const useSearchResultListItemExtensions: (children: ReactNode) => (result: SearchResult, key?: number) => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 * Props for {@link SearchResultListItemExtensions}
 */
export type SearchResultListItemExtensionsProps = Omit<ListProps, 'results'> & {
    /**
     * Search result list.
     */
    results: SearchResult[];
};
/**
 * @public
 * Render results using search extensions.
 * @param props - see {@link SearchResultListItemExtensionsProps}
 */
export declare const SearchResultListItemExtensions: (props: SearchResultListItemExtensionsProps) => import("react/jsx-runtime").JSX.Element;
