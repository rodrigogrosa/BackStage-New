import { z } from 'zod';
import { CustomFieldExtensionSchema, FieldExtensionComponentProps } from './extensions';
/** @public */
export declare function makeFieldSchema<TReturnType extends z.ZodType, TUiOptions extends z.ZodType>(options: {
    output: (zImpl: typeof z) => TReturnType;
    uiOptions?: (zImpl: typeof z) => TUiOptions;
}): FieldSchema<z.output<TReturnType>, z.output<TUiOptions>>;
/**
 * @public
 * FieldSchema encapsulates a JSONSchema7 along with the
 * matching FieldExtensionComponentProps type for a field extension.
 */
export interface FieldSchema<TReturn, TUiOptions> {
    /** @deprecated use TProps instead */
    readonly type: FieldExtensionComponentProps<TReturn, TUiOptions>;
    /** @deprecated will be removed */
    readonly uiOptionsType: TUiOptions;
    readonly schema: CustomFieldExtensionSchema;
    readonly TProps: FieldExtensionComponentProps<TReturn, TUiOptions>;
    readonly TOutput: TReturn;
}
