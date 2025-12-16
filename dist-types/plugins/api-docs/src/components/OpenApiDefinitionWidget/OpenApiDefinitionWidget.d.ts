/** @public */
export type OpenApiDefinitionWidgetProps = {
    definition: string;
    requestInterceptor?: (req: any) => any | Promise<any>;
    supportedSubmitMethods?: string[];
};
/** @public */
export declare const OpenApiDefinitionWidget: (props: OpenApiDefinitionWidgetProps) => import("react/jsx-runtime").JSX.Element;
