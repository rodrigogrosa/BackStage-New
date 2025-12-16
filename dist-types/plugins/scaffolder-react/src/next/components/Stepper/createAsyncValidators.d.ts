import { FieldValidation } from '@rjsf/utils';
import type { JsonObject } from '@backstage/types';
import { ApiHolder } from '@backstage/core-plugin-api';
import { CustomFieldValidator } from '@backstage/plugin-scaffolder-react';
/** @alpha */
export type FormValidation = {
    [name: string]: FieldValidation | FormValidation;
};
/** @alpha */
export declare const createAsyncValidators: (rootSchema: JsonObject, validators: Record<string, undefined | CustomFieldValidator<unknown, unknown>>, context: {
    apiHolder: ApiHolder;
}) => (formData: JsonObject) => Promise<FormValidation>;
