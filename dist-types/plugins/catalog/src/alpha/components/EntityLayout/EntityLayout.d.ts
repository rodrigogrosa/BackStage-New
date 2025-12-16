import { ComponentProps, ReactNode } from 'react';
import { Entity } from '@backstage/catalog-model';
import { EntityHeader } from '../EntityHeader';
export type EntityLayoutRouteProps = {
    path: string;
    title: string;
    group: string;
    children: JSX.Element;
    if?: (entity: Entity) => boolean;
};
/** @public */
export interface EntityLayoutProps {
    UNSTABLE_contextMenuOptions?: ComponentProps<typeof EntityHeader>['UNSTABLE_contextMenuOptions'];
    UNSTABLE_extraContextMenuItems?: ComponentProps<typeof EntityHeader>['UNSTABLE_extraContextMenuItems'];
    contextMenuItems?: ComponentProps<typeof EntityHeader>['contextMenuItems'];
    children?: ReactNode;
    header?: JSX.Element;
    NotFoundComponent?: ReactNode;
    /**
     * An array of relation types used to determine the parent entities in the hierarchy.
     * These relations are prioritized in the order provided, allowing for flexible
     * navigation through entity relationships.
     *
     * For example, use relation types like `["partOf", "memberOf", "ownedBy"]` to define how the entity is related to
     * its parents in the Entity Catalog.
     *
     * It adds breadcrumbs in the Entity page to enhance user navigation and context awareness.
     */
    parentEntityRelations?: string[];
}
/**
 * EntityLayout is a compound component, which allows you to define a layout for
 * entities using a sub-navigation mechanism.
 *
 * Consists of two parts: EntityLayout and EntityLayout.Route
 *
 * @example
 * ```jsx
 * <EntityLayout>
 *   <EntityLayout.Route path="/example" title="Example tab">
 *     <div>This is rendered under /example/anything-here route</div>
 *   </EntityLayout.Route>
 * </EntityLayout>
 * ```
 *
 * @public
 */
export declare const EntityLayout: {
    (props: EntityLayoutProps): import("react/jsx-runtime").JSX.Element;
    Route: (props: EntityLayoutRouteProps) => null;
};
