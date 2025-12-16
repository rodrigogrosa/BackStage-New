import { ReactNode } from 'react';
import { ResultHighlight } from '@backstage/plugin-search-common';
/**
 * Props for {@link TechDocsSearchResultListItem}.
 *
 * @public
 */
export type TechDocsSearchResultListItemProps = {
    icon?: ReactNode | ((result: any) => ReactNode);
    result?: any;
    highlight?: ResultHighlight;
    rank?: number;
    lineClamp?: number;
    asListItem?: boolean;
    asLink?: boolean;
    title?: string;
};
/**
 * Component which renders documentation and related metadata.
 *
 * @public
 */
export declare const TechDocsSearchResultListItem: (props: TechDocsSearchResultListItemProps) => import("react/jsx-runtime").JSX.Element;
