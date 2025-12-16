import { JsonObject } from '@backstage/types';
import { FieldValidation, UiSchema } from '@rjsf/utils';
/**
 * Takes a step from a Backstage Template Manifest and converts it to a JSON Schema and UI Schema for rjsf
 * @alpha
 */
export declare const extractSchemaFromStep: (inputStep: JsonObject) => {
    uiSchema: UiSchema;
    schema: JsonObject;
};
/**
 * Creates a field validation object for use in react jsonschema form
 * @alpha
 */
export declare const createFieldValidation: () => FieldValidation;
