import { CompletedRequest, CompletedResponse } from 'mockttp';
import { OperationObject } from 'openapi3-ts';
import Ajv from 'ajv';
export interface RequestParser<T> {
    parse(request: Request): Promise<T>;
}
export interface ResponseParser<T> {
    parse(response: Response): Promise<T>;
}
export interface ParserOptions {
    ajv: Ajv;
}
export interface Operation {
    schema: OperationObject;
    path: string;
    method: string;
}
export interface RequestResponsePair {
    request: CompletedRequest;
    response: CompletedResponse;
}
export interface ValidatorParams {
    pair: RequestResponsePair;
    operation: Operation;
}
export interface Validator {
    validate(pair: ValidatorParams): Promise<void>;
}
