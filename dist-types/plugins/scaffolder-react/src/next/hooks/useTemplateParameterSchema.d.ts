import { TemplateParameterSchema } from '@backstage/plugin-scaffolder-react';
/**
 * @alpha
 */
export declare const useTemplateParameterSchema: (templateRef: string) => {
    manifest?: TemplateParameterSchema;
    loading: boolean;
    error?: Error;
};
