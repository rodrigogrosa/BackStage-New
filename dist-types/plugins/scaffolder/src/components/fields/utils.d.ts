import { z } from 'zod';
import { FieldSchema as FieldSchemaType } from '@backstage/plugin-scaffolder-react';
/**
 * @public
 * @deprecated - import from {@link @backstage/plugin-scaffolder-react#FieldSchema} instead
 */
export interface FieldSchema<T, P> extends FieldSchemaType<T, P> {
}
/**
 * @public
 * @deprecated use `makeFieldSchema` instead
 * Utility function to convert zod return and UI options schemas to a
 * CustomFieldExtensionSchema with FieldExtensionComponentProps type inference
 */
export declare function makeFieldSchemaFromZod<TReturnSchema extends z.ZodType, TUiOptionsSchema extends z.ZodType = z.ZodType<any, any, {}>>(returnSchema: TReturnSchema, uiOptionsSchema?: TUiOptionsSchema): FieldSchema<TReturnSchema extends z.ZodType<any, any, infer IReturn> ? IReturn : never, TUiOptionsSchema extends z.ZodType<any, any, infer IUiOptions> ? IUiOptions : never>;
