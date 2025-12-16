import type { JsonObject, JsonValue } from '@backstage/types';
import { FormValidation } from './createAsyncValidators';
export declare function hasErrors(errors?: FormValidation): boolean;
export declare function isObject(value: JsonValue | undefined): value is JsonObject;
