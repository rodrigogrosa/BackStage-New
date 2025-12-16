import { DependencyGraphTypes } from '@backstage/core-components';
import { MouseEventHandler } from 'react';
import { Entity } from '@backstage/catalog-model';
import { JsonObject } from '@backstage/types';
/**
 * Additional Data for entities.
 *
 * @public
 */
export type EntityEdgeData = {
    /**
     * Up to two relations that are connecting an entity.
     */
    relations: string[];
    /**
     * Whether the entity is visible or not.
     */
    label: 'visible';
};
/**
 * Edge between two entities.
 *
 * @public
 */
export type EntityEdge = DependencyGraphTypes.DependencyEdge<EntityEdgeData>;
/**
 * Additional data for Entity Node
 *
 * @public
 */
export type EntityNodeData = {
    /**
     * The Entity
     */
    entity: Entity;
    /**
     * Whether the entity is focused, optional, defaults to false. Focused
     * entities are highlighted in the graph.
     */
    focused?: boolean;
    /**
     * Optional color of the entity, defaults to 'default'.
     */
    color?: 'primary' | 'secondary' | 'default';
    /**
     * Optional click handler.
     */
    onClick?: MouseEventHandler<unknown>;
    /**
     * Name of the entity.
     * @deprecated use {@link EntityNodeData#entity} instead
     */
    name: string;
    /**
     * Optional kind of the entity.
     * @deprecated use {@link EntityNodeData#entity} instead
     */
    kind?: string;
    /**
     * Optional title of the entity.
     * @deprecated use {@link EntityNodeData#entity} instead
     */
    title?: string;
    /**
     * Namespace of the entity.
     * @deprecated use {@link EntityNodeData#entity} instead
     * The Entity
     */
    namespace: string;
    /**
     * Optional spec of the entity.
     * @deprecated use {@link EntityNodeData#entity} instead
     */
    spec?: JsonObject;
};
/**
 * Node representing an entity.
 *
 * @public
 */
export type EntityNode = DependencyGraphTypes.DependencyNode<EntityNodeData>;
/**
 * Render direction of the graph.
 *
 * @public
 */
export declare const Direction: {
    /**
     * Top to bottom.
     */
    readonly TOP_BOTTOM: "TB";
    /**
     * Bottom to top.
     */
    readonly BOTTOM_TOP: "BT";
    /**
     * Left to right.
     */
    readonly LEFT_RIGHT: "LR";
    /**
     * Right to left.
     */
    readonly RIGHT_LEFT: "RL";
};
/**
 * @public
 */
export type Direction = (typeof Direction)[keyof typeof Direction];
/**
 * @public
 */
export declare namespace Direction {
    type TOP_BOTTOM = typeof Direction.TOP_BOTTOM;
    type BOTTOM_TOP = typeof Direction.BOTTOM_TOP;
    type LEFT_RIGHT = typeof Direction.LEFT_RIGHT;
    type RIGHT_LEFT = typeof Direction.RIGHT_LEFT;
}
