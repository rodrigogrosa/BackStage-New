import { Extension } from '@backstage/core-plugin-api';
import type { FormProps as SchemaFormProps } from '@rjsf/core';
import { PropsWithChildren, ComponentType } from 'react';
/**
 * The field template from `@rjsf/core` which is a react component that gets passed `@rjsf/core` field related props.
 *
 * @public
 */
export type LayoutTemplate<T = any> = NonNullable<SchemaFormProps<T>['uiSchema']>['ui:ObjectFieldTemplate'];
/**
 * The type of layouts that is passed to the TemplateForms
 *
 * @public
 */
export interface LayoutOptions<P = any> {
    name: string;
    component: LayoutTemplate<P>;
}
/**
 * A type used to wrap up the FieldExtension to embed the ReturnValue and the InputProps
 * @public
 */
export type LayoutComponent<_TInputProps> = () => null;
/**
 * Method for creating custom Layouts that can be used in the scaffolder frontend form
 *
 * @public
 */
export declare function createScaffolderLayout<TInputProps = unknown>(options: LayoutOptions): Extension<LayoutComponent<TInputProps>>;
/**
 * The wrapping component for defining scaffolder layouts as children
 *
 * @public
 */
export declare const ScaffolderLayouts: ComponentType<PropsWithChildren<{}>>;
