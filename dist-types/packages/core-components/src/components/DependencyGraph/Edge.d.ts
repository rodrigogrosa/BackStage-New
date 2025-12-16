import { DependencyGraphTypes as Types } from './types';
import dagre from '@dagrejs/dagre';
export type EdgeProperties = {
    label?: string;
    width?: number;
    height?: number;
    labeloffset?: number;
    labelpos?: Types.LabelPosition;
    minlen?: number;
    weight?: number;
};
export type GraphEdge<T> = Types.DependencyEdge<T> & dagre.GraphEdge & EdgeProperties;
/** @public */
export type DependencyGraphEdgeClassKey = 'path' | 'label';
/** @public */
export type EdgeComponentProps<T = unknown> = {
    id: dagre.Edge;
    edge: GraphEdge<T>;
    render?: Types.RenderLabelFunction<T>;
    setEdge: (id: dagre.Edge, edge: Types.DependencyEdge<T>) => dagre.graphlib.Graph<{}>;
    curve: 'curveStepBefore' | 'curveMonotoneX';
    showArrowHeads?: boolean;
};
export declare function Edge<EdgeData>({ render, setEdge, id, edge, curve, showArrowHeads, }: EdgeComponentProps<EdgeData>): import("react/jsx-runtime").JSX.Element;
