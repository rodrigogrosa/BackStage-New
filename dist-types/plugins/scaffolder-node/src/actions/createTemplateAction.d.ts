import { ActionContext, TemplateAction } from './types';
import { z } from 'zod';
import { Expand, JsonObject } from '@backstage/types';
/** @public */
export type TemplateExample = {
    description: string;
    example: string;
};
/** @public */
export type TemplateActionOptions<TActionInput extends JsonObject = {}, TActionOutput extends JsonObject = {}, TInputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} | ((zImpl: typeof z) => z.ZodType) = {
    [key in string]: (zImpl: typeof z) => z.ZodType;
}, TOutputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} | ((zImpl: typeof z) => z.ZodType) = {
    [key in string]: (zImpl: typeof z) => z.ZodType;
}, TSchemaType extends 'v2' = 'v2'> = {
    id: string;
    description?: string;
    examples?: TemplateExample[];
    supportsDryRun?: boolean;
    schema?: {
        input?: TInputSchema;
        output?: TOutputSchema;
    };
    handler: (ctx: ActionContext<TActionInput, TActionOutput, TSchemaType>) => Promise<void>;
};
/**
 * @ignore
 */
type FlattenOptionalProperties<T extends {
    [key in string]: unknown;
}> = Expand<{
    [K in keyof T as undefined extends T[K] ? never : K]: T[K];
} & {
    [K in keyof T as undefined extends T[K] ? K : never]?: T[K];
}>;
/**
 * This function is used to create new template actions to get type safety.
 * Will convert zod schemas to json schemas for use throughout the system.
 * @public
 */
export declare function createTemplateAction<TInputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} | ((zImpl: typeof z) => z.ZodType), TOutputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} | ((zImpl: typeof z) => z.ZodType)>(action: TemplateActionOptions<TInputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} ? {
    [key in keyof TInputSchema]: z.infer<ReturnType<TInputSchema[key]>>;
} : TInputSchema extends (zImpl: typeof z) => z.ZodType ? z.infer<ReturnType<TInputSchema>> : never, TOutputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} ? {
    [key in keyof TOutputSchema]: z.infer<ReturnType<TOutputSchema[key]>>;
} : TOutputSchema extends (zImpl: typeof z) => z.ZodType ? z.infer<ReturnType<TOutputSchema>> : never, TInputSchema, TOutputSchema, 'v2'>): TemplateAction<FlattenOptionalProperties<TInputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} ? {
    [key in keyof TInputSchema]: z.output<ReturnType<TInputSchema[key]>>;
} : TInputSchema extends (zImpl: typeof z) => z.ZodType ? z.output<ReturnType<TInputSchema>> : never>, FlattenOptionalProperties<TOutputSchema extends {
    [key in string]: (zImpl: typeof z) => z.ZodType;
} ? {
    [key in keyof TOutputSchema]: z.output<ReturnType<TOutputSchema[key]>>;
} : TOutputSchema extends (zImpl: typeof z) => z.ZodType ? z.output<ReturnType<TOutputSchema>> : never>, 'v2'>;
export {};
