import { TemplateParameterSchema } from '@backstage/plugin-scaffolder-react';
import { JsonValue } from '@backstage/types';
export declare const useFormDecorators: () => {
    run: (opts: {
        formState: Record<string, JsonValue>;
        secrets: Record<string, string>;
        manifest?: TemplateParameterSchema;
    }) => Promise<{
        formState: Record<string, JsonValue>;
        secrets: Record<string, string>;
    }>;
};
