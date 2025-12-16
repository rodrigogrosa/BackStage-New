import { z } from 'zod';
import { FormFieldExtensionData } from './types';
import { FormField } from '../api';
/**
 * @alpha
 * Creates extensions that are Field Extensions for the Scaffolder
 * */
export declare const FormFieldBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "scaffolder-form-field";
    params: {
        field: () => Promise<FormField>;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<() => Promise<FormField>, "scaffolder.form-field-loader", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        formFieldLoader: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<() => Promise<FormField>, "scaffolder.form-field-loader", {}>;
    };
}>;
/**
 * @alpha
 * Used to create a form field binding with typechecking for compliance
 */
export declare function createFormField<TReturnValue extends z.ZodType, TUiOptions extends z.ZodType>(opts: FormFieldExtensionData<TReturnValue, TUiOptions>): FormField;
