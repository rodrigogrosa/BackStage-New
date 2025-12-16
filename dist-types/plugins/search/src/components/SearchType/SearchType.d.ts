import { SearchTypeAccordionProps } from './SearchType.Accordion';
import { SearchTypeTabsProps } from './SearchType.Tabs';
/**
 * Props for {@link SearchType}.
 *
 * @public
 */
export type SearchTypeProps = {
    className?: string;
    name: string;
    values?: string[];
    defaultValue?: string[] | string | null;
};
/**
 * @public
 */
declare const SearchType: {
    (props: SearchTypeProps): import("react/jsx-runtime").JSX.Element;
    Accordion(props: SearchTypeAccordionProps): import("react/jsx-runtime").JSX.Element;
    Tabs(props: SearchTypeTabsProps): import("react/jsx-runtime").JSX.Element;
};
export { SearchType };
export type { SearchTypeAccordionProps, SearchTypeTabsProps };
