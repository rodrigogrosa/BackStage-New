import { TemplateGlobalFunction } from '../models/TemplateGlobalFunction.model';
import { TemplateGlobalValue } from '../models/TemplateGlobalValue.model';
/**
 * @public
 */
export interface ListTemplatingExtensionsResponseGlobals {
    functions: {
        [key: string]: TemplateGlobalFunction;
    };
    values: {
        [key: string]: TemplateGlobalValue;
    };
}
