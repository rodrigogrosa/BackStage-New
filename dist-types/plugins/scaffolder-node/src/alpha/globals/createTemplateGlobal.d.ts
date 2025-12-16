import { z } from 'zod';
import { CreatedTemplateGlobalFunction, CreatedTemplateGlobalValue, TemplateGlobalFunctionExample } from './types';
import { ZodFunctionSchema } from '../types';
/**
 * This function is used to create new template global values in type-safe manner.
 * @param t - CreatedTemplateGlobalValue | CreatedTemplateGlobalFunction
 * @returns t
 * @alpha
 */
export declare const createTemplateGlobalValue: (v: CreatedTemplateGlobalValue) => CreatedTemplateGlobalValue;
/**
 * This function is used to create new template global functions in type-safe manner.
 * @param fn - CreatedTemplateGlobalFunction
 * @returns fn
 * @alpha
 */
export declare const createTemplateGlobalFunction: <TFunctionArgs extends [z.ZodTypeAny, ...z.ZodTypeAny[]], TReturnType extends z.ZodTypeAny>(options: {
    id: string;
    description?: string;
    examples?: TemplateGlobalFunctionExample[];
    schema?: ZodFunctionSchema<TFunctionArgs, TReturnType>;
    fn: (...args: z.infer<z.ZodTuple<TFunctionArgs>>) => z.infer<TReturnType>;
}) => CreatedTemplateGlobalFunction<TFunctionArgs, TReturnType>;
