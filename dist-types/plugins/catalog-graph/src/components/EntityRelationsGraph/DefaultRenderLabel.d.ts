import { DependencyGraphTypes } from '@backstage/core-components';
import { EntityEdgeData } from '../../lib/types';
/** @public */
export type CustomLabelClassKey = 'text' | 'secondary';
export declare function DefaultRenderLabel({ edge: { relations }, }: DependencyGraphTypes.RenderLabelProps<EntityEdgeData>): import("react/jsx-runtime").JSX.Element;
