/**
 * The Backstage plugin that provides your backstage app with search
 *
 * @packageDocumentation
 */
export type { HomePageSearchBarProps } from './components/HomePageComponent';
export { SearchModal, SearchModalProvider, useSearchModal, } from './components/SearchModal';
export type { SearchModalChildrenProps, SearchModalProps, SearchModalProviderProps, SearchModalValue, } from './components/SearchModal';
export { SearchPage as Router } from './components/SearchPage';
export { SearchType } from './components/SearchType';
export type { SearchTypeAccordionProps, SearchTypeTabsProps, SearchTypeProps, } from './components/SearchType';
export { SidebarSearch } from './components/SidebarSearch';
export type { SidebarSearchProps } from './components/SidebarSearch';
export type { SidebarSearchModalProps } from './components/SidebarSearchModal';
export { HomePageSearchBar, SearchPage, SidebarSearchModal, searchPlugin as plugin, searchPlugin, } from './plugin';
