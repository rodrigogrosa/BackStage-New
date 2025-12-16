import { z, AnyZodObject } from 'zod';
import { LoggerService, BackstageCredentials } from '@backstage/backend-plugin-api';
/**
 * @alpha
 */
export type ActionsRegistryActionContext<TInputSchema extends AnyZodObject> = {
    input: z.infer<TInputSchema>;
    logger: LoggerService;
    credentials: BackstageCredentials;
};
/**
 * @alpha
 */
export type ActionsRegistryActionOptions<TInputSchema extends AnyZodObject, TOutputSchema extends AnyZodObject> = {
    name: string;
    title: string;
    description: string;
    schema: {
        input: (zod: typeof z) => TInputSchema;
        output: (zod: typeof z) => TOutputSchema;
    };
    attributes?: {
        destructive?: boolean;
        idempotent?: boolean;
        readOnly?: boolean;
    };
    action: (context: ActionsRegistryActionContext<TInputSchema>) => Promise<z.infer<TOutputSchema> extends void ? void : {
        output: z.infer<TOutputSchema>;
    }>;
};
/**
 * @alpha
 */
export interface ActionsRegistryService {
    register<TInputSchema extends AnyZodObject, TOutputSchema extends AnyZodObject>(options: ActionsRegistryActionOptions<TInputSchema, TOutputSchema>): void;
}
