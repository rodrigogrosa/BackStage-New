import { SVGProps } from 'react';
import { DependencyGraphTypes as Types } from './types';
/**
 * Properties of {@link DependencyGraph}
 *
 * @public
 * @remarks
 * `<NodeData>` and `<EdgeData>` are useful when rendering custom or edge labels
 */
export interface DependencyGraphProps<NodeData, EdgeData> extends SVGProps<SVGSVGElement> {
    /**
     * Edges of graph
     */
    edges: Types.DependencyEdge<EdgeData>[];
    /**
     * Nodes of Graph
     */
    nodes: Types.DependencyNode<NodeData>[];
    /**
     * Graph {@link DependencyGraphTypes.(Direction:namespace) | direction}
     *
     * @remarks
     *
     * Default: `DependencyGraphTypes.Direction.TOP_BOTTOM`
     */
    direction?: Types.Direction;
    /**
     * Node {@link DependencyGraphTypes.(Alignment:namespace) | alignment}
     */
    align?: Types.Alignment;
    /**
     * Margin between nodes on each rank
     *
     * @remarks
     *
     * Default: 50
     */
    nodeMargin?: number;
    /**
     * Margin between edges
     *
     * @remarks
     *
     * Default: 10
     */
    edgeMargin?: number;
    /**
     * Margin between each rank
     *
     * @remarks
     *
     * Default: 50
     */
    rankMargin?: number;
    /**
     * Margin on left and right of whole graph
     *
     * @remarks
     *
     * Default: 0
     */
    paddingX?: number;
    /**
     * Margin on top and bottom of whole graph
     *
     * @remarks
     *
     * Default: 0
     */
    paddingY?: number;
    /**
     * Heuristic used to find set of edges that will make graph acyclic
     */
    acyclicer?: 'greedy';
    /**
     * {@link DependencyGraphTypes.(Ranker:namespace) | Algorithm} used to rank nodes
     *
     * @remarks
     *
     * Default: `DependencyGraphTypes.Ranker.NETWORK_SIMPLEX`
     */
    ranker?: Types.Ranker;
    /**
     * {@link DependencyGraphTypes.(LabelPosition:namespace) | Position} of label in relation to edge
     *
     * @remarks
     *
     * Default: `DependencyGraphTypes.LabelPosition.RIGHT`
     */
    labelPosition?: Types.LabelPosition;
    /**
     * How much to move label away from edge
     *
     * @remarks
     *
     * Applies only when {@link DependencyGraphProps.labelPosition} is `DependencyGraphTypes.LabelPosition.LEFT` or
     * `DependencyGraphTypes.LabelPosition.RIGHT`
     */
    labelOffset?: number;
    /**
     * Minimum number of ranks to keep between connected nodes
     */
    edgeRanks?: number;
    /**
     * Weight applied to edges in graph
     */
    edgeWeight?: number;
    /**
     * Custom edge rendering component
     */
    renderEdge?: Types.RenderEdgeFunction<EdgeData>;
    /**
     * Custom node rendering component
     */
    renderNode?: Types.RenderNodeFunction<NodeData>;
    /**
     * Custom label rendering component
     */
    renderLabel?: Types.RenderLabelFunction<EdgeData>;
    /**
     * {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Element/defs | Defs} shared by rendered SVG to be used by
     * {@link DependencyGraphProps.renderNode} and/or {@link DependencyGraphProps.renderLabel}
     */
    defs?: JSX.Element | JSX.Element[];
    /**
     * Controls zoom behavior of graph
     *
     * @remarks
     *
     * Default: `enabled`
     */
    zoom?: 'enabled' | 'disabled' | 'enable-on-click';
    /**
     * A factory for curve generators addressing both lines and areas.
     *
     * @remarks
     *
     * Default: 'curveMonotoneX'
     */
    curve?: 'curveStepBefore' | 'curveMonotoneX';
    /**
     * Controls if the arrow heads should be rendered or not.
     *
     * Default: false
     */
    showArrowHeads?: boolean;
    /**
     * Controls if the graph should be contained or grow
     *
     * @remarks
     *
     * Default: 'grow'
     */
    fit?: 'grow' | 'contain';
    /**
     * Controls if user can toggle fullscreen mode
     *
     * @remarks
     *
     * Default: true
     */
    allowFullscreen?: boolean;
}
/**
 * Graph component used to visualize relations between entities
 *
 * @public
 */
export declare function DependencyGraph<NodeData, EdgeData>(props: DependencyGraphProps<NodeData, EdgeData>): import("react/jsx-runtime").JSX.Element;
