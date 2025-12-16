import { z } from 'zod';
import { ZodFunctionSchema } from '../types';
export type { TemplateFilter } from '../../types';
/** @alpha */
export type TemplateFilterExample = {
    description?: string;
    example: string;
    notes?: string;
};
/** @alpha */
export type CreatedTemplateFilter<TFunctionArgs extends [z.ZodTypeAny, ...z.ZodTypeAny[]], TReturnType extends z.ZodTypeAny> = {
    id: string;
    description?: string;
    examples?: TemplateFilterExample[];
    schema?: ZodFunctionSchema<TFunctionArgs, TReturnType>;
    filter: (...args: z.infer<z.ZodTuple<TFunctionArgs>>) => z.infer<TReturnType>;
};
