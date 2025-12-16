import { Entity } from '@backstage/catalog-model';
import { ReactNode } from 'react';
/**
 * Props for {@link EntityListDocsGrid}
 *
 * @public
 */
export type DocsGroupConfig = {
    title: ReactNode;
    filterPredicate: ((entity: Entity) => boolean) | string;
};
/**
 * Props for {@link EntityListDocsGrid}
 *
 * @public
 */
export type EntityListDocsGridPageProps = {
    groups?: DocsGroupConfig[];
};
/**
 * Component responsible to get entities from entity list context and pass down to DocsCardGrid
 *
 * @public
 */
export declare const EntityListDocsGrid: (props: EntityListDocsGridPageProps) => import("react/jsx-runtime").JSX.Element;
