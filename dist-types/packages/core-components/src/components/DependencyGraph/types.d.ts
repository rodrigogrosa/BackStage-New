/**
 * Types used to customize and provide data to {@link DependencyGraph}
 *
 * @packageDocumentation
 */
import { ReactNode } from 'react';
/**
 * Types for the {@link DependencyGraph} component.
 *
 * @public
 */
export declare namespace DependencyGraphTypes {
    /**
     * Edge of {@link DependencyGraph}
     *
     * @public
     */
    type DependencyEdge<T = {}> = T & {
        /**
         * ID of {@link DependencyNode} from where the Edge start
         */
        from: string;
        /**
         * ID of {@link DependencyNode} to where the Edge goes to
         */
        to: string;
        /**
         * Label assigned and rendered with the Edge
         */
        label?: string;
        /**
         * Distance to a root entity
         */
        distance?: number;
    };
    /**
     * Properties of {@link DependencyGraphTypes.RenderLabelFunction} for {@link DependencyGraphTypes.DependencyEdge}
     *
     * @public
     */
    type RenderLabelProps<T = unknown> = {
        edge: DependencyEdge<T>;
    };
    /**
     * Custom React component for edge labels
     *
     * @public
     */
    type RenderLabelFunction<T = {}> = (props: RenderLabelProps<T>) => ReactNode;
    /**
     * Node of {@link DependencyGraph}
     *
     * @public
     */
    type DependencyNode<T = {}> = T & {
        id: string;
    };
    /**
     * Properties of {@link DependencyGraphTypes.RenderNodeFunction} for {@link DependencyGraphTypes.DependencyNode}
     *
     * @public
     */
    type RenderNodeProps<T = unknown> = {
        node: DependencyNode<T>;
    };
    /**
     * Custom React component for graph {@link DependencyGraphTypes.DependencyNode}
     *
     * @public
     */
    type RenderNodeFunction<T = {}> = (props: RenderNodeProps<T>) => ReactNode;
    /**
     * Properties of {@link DependencyGraphTypes.RenderEdgeFunction} for {@link DependencyGraphTypes.DependencyEdge}
     *
     * @public
     */
    type RenderEdgeProps<T = {}> = {
        edge: T & {
            points: {
                x: number;
                y: number;
            }[];
            label?: string;
            labeloffset?: number;
            labelpos?: string;
            width?: number;
            height?: number;
            weight?: number;
            minlen?: number;
            showArrowHeads?: boolean;
            from?: string;
            to?: string;
            relations?: string[];
        };
        id: {
            v: string;
            w: string;
            name?: string | undefined;
        };
    };
    /**
     * Custom React component for graph {@link DependencyGraphTypes.DependencyEdge}
     *
     * @public
     */
    type RenderEdgeFunction<T = {}> = (props: RenderEdgeProps<T>) => ReactNode;
    /**
     * Graph direction
     *
     * @public
     */
    const Direction: {
        /**
         * Top to Bottom
         */
        readonly TOP_BOTTOM: "TB";
        /**
         * Bottom to Top
         */
        readonly BOTTOM_TOP: "BT";
        /**
         * Left to Right
         */
        readonly LEFT_RIGHT: "LR";
        /**
         * Right to Left
         */
        readonly RIGHT_LEFT: "RL";
    };
    /**
     * @public
     */
    type Direction = (typeof Direction)[keyof typeof Direction];
    /**
     * @public
     */
    namespace Direction {
        type TOP_BOTTOM = typeof Direction.TOP_BOTTOM;
        type BOTTOM_TOP = typeof Direction.BOTTOM_TOP;
        type LEFT_RIGHT = typeof Direction.LEFT_RIGHT;
        type RIGHT_LEFT = typeof Direction.RIGHT_LEFT;
    }
    /**
     * Node alignment
     *
     * @public
     */
    const Alignment: {
        /**
         * Up Left
         */
        readonly UP_LEFT: "UL";
        /**
         * Up Right
         */
        readonly UP_RIGHT: "UR";
        /**
         * Down Left
         */
        readonly DOWN_LEFT: "DL";
        /**
         * Down Right
         */
        readonly DOWN_RIGHT: "DR";
    };
    /**
     * @public
     */
    type Alignment = (typeof Alignment)[keyof typeof Alignment];
    /**
     * @public
     */
    namespace Alignment {
        type UP_LEFT = typeof Alignment.UP_LEFT;
        type UP_RIGHT = typeof Alignment.UP_RIGHT;
        type DOWN_LEFT = typeof Alignment.DOWN_LEFT;
        type DOWN_RIGHT = typeof Alignment.DOWN_RIGHT;
    }
    /**
     * Algorithm used to rand nodes in graph
     *
     * @public
     */
    const Ranker: {
        /**
         * {@link https://en.wikipedia.org/wiki/Network_simplex_algorithm | Network Simplex} algorithm
         */
        readonly NETWORK_SIMPLEX: "network-simplex";
        /**
         * Tight Tree algorithm
         */
        readonly TIGHT_TREE: "tight-tree";
        /**
         * Longest path algorithm
         *
         * @remarks
         *
         * Simplest and fastest
         */
        readonly LONGEST_PATH: "longest-path";
    };
    /**
     * @public
     */
    type Ranker = (typeof Ranker)[keyof typeof Ranker];
    /**
     * @public
     */
    namespace Ranker {
        type NETWORK_SIMPLEX = typeof Ranker.NETWORK_SIMPLEX;
        type TIGHT_TREE = typeof Ranker.TIGHT_TREE;
        type LONGEST_PATH = typeof Ranker.LONGEST_PATH;
    }
    /**
     * Position of label in relation to the edge
     *
     * @public
     */
    const LabelPosition: {
        readonly LEFT: "l";
        readonly RIGHT: "r";
        readonly CENTER: "c";
    };
    /**
     * @public
     */
    type LabelPosition = (typeof LabelPosition)[keyof typeof LabelPosition];
    /**
     * @public
     */
    namespace LabelPosition {
        type LEFT = typeof LabelPosition.LEFT;
        type RIGHT = typeof LabelPosition.RIGHT;
        type CENTER = typeof LabelPosition.CENTER;
    }
}
