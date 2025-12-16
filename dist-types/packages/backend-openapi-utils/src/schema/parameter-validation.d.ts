import { OpenAPIObject, ParameterObject, SchemaObject } from 'openapi3-ts';
import { Operation, ParserOptions, RequestParser, Validator, ValidatorParams } from './types';
import Ajv from 'ajv';
type ReferencelessSchemaObject = SchemaObject & {
    $ref?: never;
};
type ReferencelessParameterObject = Omit<ParameterObject, 'schema'> & {
    schema: ReferencelessSchemaObject;
};
declare class BaseParameterParser {
    ajv: Ajv;
    operation: Operation;
    parameters: Record<string, ReferencelessParameterObject>;
    constructor(parameterIn: string, operation: Operation, options: ParserOptions);
    /**
     * Attempt to transform a string value to its expected type, this allows Ajv to perform validation. As these are parameters,
     *  support for edge cases like nested type casting is not currently supported.
     * @param value
     * @param schema
     * @returns
     */
    optimisticallyParseValue(value: string, schema: SchemaObject): string | number | boolean;
}
export declare class QueryParameterParser extends BaseParameterParser implements RequestParser<Record<string, any>> {
    #private;
    constructor(operation: Operation, options: ParserOptions);
    parse(request: Request): Promise<Record<string, any>>;
}
export declare class HeaderParameterParser extends BaseParameterParser implements RequestParser<Record<string, any>> {
    constructor(operation: Operation, options: ParserOptions);
    parse(request: Request): Promise<Record<string, any>>;
}
export declare class PathParameterParser extends BaseParameterParser implements RequestParser<Record<string, any>> {
    constructor(operation: Operation, options: ParserOptions);
    parse(request: Request): Promise<Record<string, any>>;
    static parsePath({ operation, schema, path, }: {
        operation: Operation;
        schema: string;
        path: string;
    }): Record<string, string>;
}
export declare class ParameterValidator implements Validator {
    schema: OpenAPIObject;
    cache: Record<string, any>;
    constructor(schema: OpenAPIObject);
    validate({ pair: { request, response }, operation }: ValidatorParams): Promise<void>;
}
export {};
