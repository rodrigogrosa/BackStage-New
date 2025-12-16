import { AsyncApiResolver } from './AsyncApiDefinition';
/** @public */
export type AsyncApiDefinitionWidgetProps = {
    definition: string;
    resolvers?: AsyncApiResolver[];
};
/** @public */
export declare const AsyncApiDefinitionWidget: (props: AsyncApiDefinitionWidgetProps) => import("react/jsx-runtime").JSX.Element;
