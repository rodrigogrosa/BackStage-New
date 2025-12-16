import { SidebarSearchModalProps } from './components/SidebarSearchModal';
export declare const rootRouteRef: import("@backstage/core-plugin-api").RouteRef<undefined>;
/**
 * @public
 */
export declare const searchPlugin: import("@backstage/core-plugin-api").BackstagePlugin<{
    root: import("@backstage/core-plugin-api").RouteRef<undefined>;
}, {}>;
/**
 * @public
 */
export declare const SearchPage: () => import("react/jsx-runtime").JSX.Element;
/**
 * @public
 */
export declare const SidebarSearchModal: (props: SidebarSearchModalProps) => JSX.Element | null;
/**
 * @public
 */
export declare const HomePageSearchBar: (props: import(".").HomePageSearchBarProps) => import("react/jsx-runtime").JSX.Element;
