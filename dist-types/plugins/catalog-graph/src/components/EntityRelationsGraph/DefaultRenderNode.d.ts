import { DependencyGraphTypes } from '@backstage/core-components';
import { EntityNodeData } from '../../lib/types';
/** @public */
export type CustomNodeClassKey = 'node' | 'text' | 'clickable';
export declare function DefaultRenderNode({ node: { id, entity, color, focused, onClick }, }: DependencyGraphTypes.RenderNodeProps<EntityNodeData>): import("react/jsx-runtime").JSX.Element;
