/**
 * @public
 */
export type SearchTypeAccordionProps = {
    name: string;
    types: Array<{
        value: string;
        name: string;
        icon: JSX.Element;
    }>;
    defaultValue?: string;
    showCounts?: boolean;
};
export declare const SearchTypeAccordion: (props: SearchTypeAccordionProps) => import("react/jsx-runtime").JSX.Element;
