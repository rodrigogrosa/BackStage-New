import { CustomFieldValidator, FieldExtensionOptions, FieldExtensionComponentProps, FieldExtensionUiSchema, CustomFieldExtensionSchema } from './types';
import { Extension } from '@backstage/core-plugin-api';
import { UIOptionsType } from '@rjsf/utils';
/**
 * Method for creating field extensions that can be used in the scaffolder
 * frontend form.
 * @public
 */
export declare function createScaffolderFieldExtension<TReturnValue = unknown, TInputProps extends UIOptionsType = {}>(options: FieldExtensionOptions<TReturnValue, TInputProps>): Extension<FieldExtensionComponent<TReturnValue, TInputProps>>;
/**
 * The Wrapping component for defining fields extensions inside
 *
 * @public
 */
export declare const ScaffolderFieldExtensions: React.ComponentType<React.PropsWithChildren<{}>>;
/**
 * The type used to wrap up the Layout and embed the input props
 *
 * @public
 */
export type FieldExtensionComponent<_TReturnValue, _TInputProps> = () => null;
export type { CustomFieldValidator, FieldExtensionOptions, FieldExtensionComponentProps, FieldExtensionUiSchema, CustomFieldExtensionSchema, };
export * from './rjsf';
