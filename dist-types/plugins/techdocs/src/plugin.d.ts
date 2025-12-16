import { SearchResultListItemExtensionProps } from '@backstage/plugin-search-react';
import { TechDocsSearchResultListItemProps } from './search/components/TechDocsSearchResultListItem';
/**
 * The Backstage plugin that renders technical documentation for your components
 *
 * @public
 */
export declare const techdocsPlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
    docRoot: import("@backstage/core-plugin-api").RouteRef<{
        name: string;
        kind: string;
        namespace: string;
    }>;
    entityContent: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}>;
/**
 * Routable extension used to render docs
 *
 * @public
 */
export declare const TechdocsPage: () => import("react/jsx-runtime").JSX.Element;
/**
 * Routable extension used to render docs on Entity page
 *
 * @public
 */
export declare const EntityTechdocsContent: ({ children, withSearch, }: import("react").PropsWithChildren<{
    withSearch?: boolean;
}>) => import("react/jsx-runtime").JSX.Element;
/**
 * Component which takes a custom tabs config object and renders a documentation landing page.
 *
 * @public
 */
export declare const TechDocsCustomHome: (props: import("./home").TechDocsCustomHomeProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Responsible for rendering the provided router element
 *
 * @public
 */
export declare const TechDocsIndexPage: (props: import("./home").TechDocsIndexPageProps) => import("react/jsx-runtime").JSX.Element;
/**
 * Component responsible for composing a TechDocs reader page experience
 *
 * @public
 */
export declare const TechDocsReaderPage: (props: import("./reader").TechDocsReaderPageProps) => import("react/jsx-runtime").JSX.Element;
/**
 * React extension used to render results on Search page or modal
 *
 * @public
 */
export declare const TechDocsSearchResultListItem: (props: SearchResultListItemExtensionProps<TechDocsSearchResultListItemProps>) => JSX.Element | null;
