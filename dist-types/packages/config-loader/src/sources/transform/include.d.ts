import { TransformFunc, ReadFileFunc } from './types';
import { SubstitutionFunc } from '../types';
/**
 * Transforms a include description into the actual included value.
 */
export declare function createIncludeTransform(env: SubstitutionFunc, readFile: ReadFileFunc, substitute: TransformFunc): TransformFunc;
