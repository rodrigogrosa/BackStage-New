import { TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
import { CreatedTemplateFilter, CreatedTemplateGlobal, CreatedTemplateGlobalFunction, CreatedTemplateGlobalValue } from '@backstage/plugin-scaffolder-node/alpha';
import { Schema } from 'jsonschema';
/**
 * Converts template filters to a record of filter functions
 */
export declare function convertFiltersToRecord(filters?: Record<string, TemplateFilter> | CreatedTemplateFilter<any, any>[]): Record<string, TemplateFilter>;
type ExportFunctionSchema = {
    arguments?: Schema[];
    output?: Schema;
};
type ExportFilterSchema = {
    input?: Schema;
} & ExportFunctionSchema;
type ExportFilter = Pick<CreatedTemplateFilter<any, any>, 'description' | 'examples'> & {
    schema?: ExportFilterSchema;
};
/**
 * Extracts metadata from template filters
 */
export declare function extractFilterMetadata(filters?: Record<string, TemplateFilter> | CreatedTemplateFilter<any, any>[]): Record<string, ExportFilter>;
/**
 * Extracts metadata from template global functions
 */
export declare function extractGlobalFunctionMetadata(globals?: Record<string, TemplateGlobal> | CreatedTemplateGlobal[]): Record<string, Pick<CreatedTemplateGlobalFunction<any, any>, 'description' | 'examples'> & {
    schema?: ExportFunctionSchema;
}>;
/**
 * Extracts metadata from template global values
 */
export declare function extractGlobalValueMetadata(globals?: Record<string, TemplateGlobal> | CreatedTemplateGlobal[]): Record<string, Omit<CreatedTemplateGlobalValue, 'id'>>;
/**
 * Converts template globals to a record of global values and functions
 */
export declare function convertGlobalsToRecord(globals?: Record<string, TemplateGlobal> | CreatedTemplateGlobal[]): Record<string, TemplateGlobal>;
export {};
