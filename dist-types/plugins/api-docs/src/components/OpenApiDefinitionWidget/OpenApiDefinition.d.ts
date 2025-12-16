import { SwaggerUIProps } from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';
export type OpenApiDefinitionProps = {
    definition: string;
} & Omit<SwaggerUIProps, 'spec'>;
export declare const OpenApiDefinition: ({ definition, ...swaggerUiProps }: OpenApiDefinitionProps) => import("react/jsx-runtime").JSX.Element;
