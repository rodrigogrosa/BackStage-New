import { JSX } from 'react';
import { EntityFilterQuery } from '@backstage/catalog-client';
/**
 * Props customizing the <FeaturedDocsCard/> component.
 *
 * @public
 */
export type FeaturedDocsCardProps = {
    /** The entity filter used to display only the intended item/s */
    filter: EntityFilterQuery;
    /** An optional ReactNode for empty states */
    emptyState?: JSX.Element;
    /** An optional linkDestination to set for the Featured Doc  */
    linkDestination?: string;
    /** An optional limit to set for link destination  */
    responseLimit?: number;
    /** An optional string to customize sublink text */
    subLinkText?: string;
};
/** @public */
export type FeaturedDocsCardClassKey = 'docDescription' | 'docSubLink' | 'docsTitleLink';
/**
 * A component to display specific Featured Docs.
 *
 * @public
 */
export declare const Content: (props: FeaturedDocsCardProps) => JSX.Element;
