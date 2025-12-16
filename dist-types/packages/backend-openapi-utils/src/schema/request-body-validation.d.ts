import { JsonObject } from '@backstage/types';
import { Operation, ParserOptions, RequestParser } from './types';
import { ValidateFunction } from 'ajv';
import { RequestBodyObject, SchemaObject } from 'openapi3-ts';
declare class DisabledRequestBodyParser implements RequestParser<JsonObject | undefined> {
    operation: Operation;
    constructor(operation: Operation);
    parse(request: Request): Promise<JsonObject | undefined>;
}
export declare class RequestBodyParser implements RequestParser<JsonObject | undefined> {
    operation: Operation;
    disabled: boolean;
    validate: ValidateFunction;
    schema: SchemaObject;
    requestBodySchema: RequestBodyObject;
    static fromOperation(operation: Operation, options: ParserOptions): DisabledRequestBodyParser | RequestBodyParser;
    constructor(operation: Operation, options: ParserOptions);
    parse(request: Request): Promise<JsonObject | undefined>;
}
export {};
