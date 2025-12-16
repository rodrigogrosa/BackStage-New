import { Entity } from '@backstage/catalog-model';
import { IconComponent } from '@backstage/core-plugin-api';
import { TabProps } from '@material-ui/core/Tab';
import { ElementType, ReactNode } from 'react';
/** @public */
export type EntityLayoutRouteProps = {
    path: string;
    title: string;
    children: JSX.Element;
    if?: (entity: Entity) => boolean;
    tabProps?: TabProps<ElementType, {
        component?: ElementType;
    }>;
};
interface ExtraContextMenuItem {
    title: string;
    Icon: IconComponent;
    onClick: () => void;
}
type VisibleType = 'visible' | 'hidden' | 'disable';
interface EntityContextMenuOptions {
    disableUnregister: boolean | VisibleType;
}
/** @public */
export interface EntityLayoutProps {
    UNSTABLE_extraContextMenuItems?: ExtraContextMenuItem[];
    UNSTABLE_contextMenuOptions?: EntityContextMenuOptions;
    children?: ReactNode;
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
export {};
