import { JsonPrimitive } from '../models/JsonPrimitive.model';
/**
 * A type representing all allowed JSON values.
 * @public
 */
export type JsonValue = Array<JsonValue> | JsonPrimitive | {
    [key: string]: any;
};
