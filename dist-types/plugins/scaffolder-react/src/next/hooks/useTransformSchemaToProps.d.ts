import { LayoutOptions } from '../../layouts';
import { type ParsedTemplateSchema } from './useTemplateSchema';
interface Options {
    layouts?: LayoutOptions[];
}
export declare const useTransformSchemaToProps: (step: ParsedTemplateSchema, options?: Options) => ParsedTemplateSchema;
export {};
