import { ApiHolder } from '@backstage/core-plugin-api';
import { PropsWithChildren } from 'react';
import { JsonObject } from '@backstage/types';
import { JSONSchema7 } from 'json-schema';
import { UiSchema, UIOptionsType, FieldValidation } from '@rjsf/utils';
import { ScaffolderRJSFFieldProps } from './rjsf';
/**
 * Type for Field Extension Props for RJSF v5
 *
 * @public
 */
export interface FieldExtensionComponentProps<TFieldReturnValue, TUiOptions = {}> extends PropsWithChildren<ScaffolderRJSFFieldProps<TFieldReturnValue>> {
    uiSchema: FieldExtensionUiSchema<TFieldReturnValue, TUiOptions>;
}
/**
 * Type for the Custom Field Extension schema.
 *
 * @public
 */
export type CustomFieldExtensionSchema = {
    returnValue: JSONSchema7;
    uiOptions?: JSONSchema7;
};
/**
 * Type for Field Extension UiSchema
 *
 * @public
 */
export interface FieldExtensionUiSchema<TFieldReturnValue, TUiOptions> extends UiSchema<TFieldReturnValue> {
    'ui:options'?: TUiOptions & UIOptionsType<TFieldReturnValue>;
}
/**
 * Field validation type for Custom Field Extensions.
 *
 * @public
 */
export type CustomFieldValidator<TFieldReturnValue, TUiOptions = unknown> = (data: TFieldReturnValue, field: FieldValidation, context: {
    apiHolder: ApiHolder;
    formData: JsonObject;
    schema: JsonObject;
    uiSchema?: FieldExtensionUiSchema<TFieldReturnValue, TUiOptions>;
}) => void | Promise<void>;
/**
 * Type for the Custom Field Extension with the
 * name and components and validation function.
 *
 * @public
 */
export type FieldExtensionOptions<TFieldReturnValue = unknown, TUiOptions = unknown> = {
    name: string;
    component: (props: FieldExtensionComponentProps<TFieldReturnValue, TUiOptions>) => JSX.Element | null;
    validation?: CustomFieldValidator<TFieldReturnValue, TUiOptions>;
    schema?: CustomFieldExtensionSchema;
};
