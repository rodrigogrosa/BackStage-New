import { ZodFunctionSchema } from '../types';
import { CreatedTemplateFilter, TemplateFilterExample } from './types';
import { z } from 'zod';
/**
 * This function is used to create new template filters in type-safe manner.
 * @alpha
 */
export declare const createTemplateFilter: <TFunctionArgs extends [z.ZodTypeAny, ...z.ZodTypeAny[]], TReturnType extends z.ZodTypeAny>(options: {
    id: string;
    description?: string;
    examples?: TemplateFilterExample[];
    schema?: ZodFunctionSchema<TFunctionArgs, TReturnType>;
    filter: (...args: z.infer<z.ZodTuple<TFunctionArgs>>) => z.infer<TReturnType>;
}) => CreatedTemplateFilter<TFunctionArgs, TReturnType>;
