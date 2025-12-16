import { JsonObject, JsonValue } from '@backstage/types';
import { TransformFunc } from './types';
/**
 * Applies a set of transforms to raw configuration data.
 */
export declare function applyConfigTransforms(input: JsonValue, context: {
    dir?: string;
}, transforms: TransformFunc[]): Promise<JsonObject>;
