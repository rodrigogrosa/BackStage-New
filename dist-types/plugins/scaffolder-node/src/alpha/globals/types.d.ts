import { JsonValue } from '@backstage/types';
import { z } from 'zod';
import { ZodFunctionSchema } from '../types';
export type { TemplateGlobal } from '../../types';
/** @alpha */
export type CreatedTemplateGlobalValue<T extends JsonValue = JsonValue> = {
    id: string;
    value: T;
    description?: string;
};
/** @alpha */
export type TemplateGlobalFunctionExample = {
    description?: string;
    example: string;
    notes?: string;
};
/** @alpha */
export type CreatedTemplateGlobalFunction<TFunctionArgs extends [z.ZodTypeAny, ...z.ZodTypeAny[]], TReturnType extends z.ZodTypeAny> = {
    id: string;
    description?: string;
    examples?: TemplateGlobalFunctionExample[];
    schema?: ZodFunctionSchema<TFunctionArgs, TReturnType>;
    fn: (...args: z.infer<z.ZodTuple<TFunctionArgs>>) => z.infer<TReturnType>;
};
/** @alpha */
export type CreatedTemplateGlobal = CreatedTemplateGlobalValue | CreatedTemplateGlobalFunction<any, any>;
