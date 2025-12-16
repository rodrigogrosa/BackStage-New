import { DependencyGraphTypes as Types } from './types';
import dagre from '@dagrejs/dagre';
/** @public */
export type DependencyGraphNodeClassKey = 'node';
export type GraphNode<T> = dagre.Node<Types.DependencyNode<T>>;
export type NodeComponentProps<T> = {
    node: GraphNode<T>;
    render?: Types.RenderNodeFunction<T>;
    setNode: dagre.graphlib.Graph['setNode'];
};
export declare function Node<T>({ render, setNode, node, }: NodeComponentProps<T>): import("react/jsx-runtime").JSX.Element;
