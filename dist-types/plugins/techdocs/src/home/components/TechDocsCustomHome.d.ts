import { FC } from 'react';
import { CSSProperties } from '@material-ui/styles/withStyles';
import { Entity } from '@backstage/catalog-model';
import { DocsTableRow } from './Tables';
import { TableOptions } from '@backstage/core-components';
import { EntityFilterQuery } from '@backstage/catalog-client';
/**
 * Available panel types
 *
 * @public
 */
export type PanelType = 'DocsCardGrid' | 'DocsTable' | 'TechDocsIndexPage' | 'InfoCardGrid';
/**
 * Type representing Panel props
 *
 * @public
 */
export interface PanelProps {
    options?: TableOptions<DocsTableRow>;
    linkContent?: string | JSX.Element;
    linkDestination?: (entity: Entity) => string | undefined;
    PageWrapper?: FC;
    CustomHeader?: FC;
}
/**
 * Type representing a TechDocsCustomHome panel.
 *
 * @public
 */
export interface PanelConfig {
    title: string;
    description: string;
    panelType: PanelType;
    panelCSS?: CSSProperties;
    filterPredicate: ((entity: Entity) => boolean) | string;
    panelProps?: PanelProps;
}
/**
 * Type representing a TechDocsCustomHome tab.
 *
 * @public
 */
export interface TabConfig {
    label: string;
    panels: PanelConfig[];
}
/**
 * Type representing a list of TechDocsCustomHome tabs.
 *
 * @public
 */
export type TabsConfig = TabConfig[];
/**
 * Component which can be used to render entities in a custom way.
 *
 * @public
 */
export declare const CustomDocsPanel: ({ config, entities, index, }: {
    config: PanelConfig;
    entities: Entity[];
    index: number;
}) => import("react/jsx-runtime").JSX.Element;
/**
 * Props for {@link TechDocsCustomHome}
 *
 * @public
 */
export type TechDocsCustomHomeProps = {
    tabsConfig: TabsConfig;
    filter?: EntityFilterQuery;
    CustomPageWrapper?: FC;
};
export declare const TechDocsCustomHome: (props: TechDocsCustomHomeProps) => import("react/jsx-runtime").JSX.Element;
