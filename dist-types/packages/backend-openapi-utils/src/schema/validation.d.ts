import { CompletedRequest, CompletedResponse } from 'mockttp';
import { OpenAPIObject, OperationObject } from 'openapi3-ts';
import { Validator } from './types';
/**
 * Find an operation in an OpenAPI schema that matches a request. This is done by comparing the request URL to the paths in the schema.
 * @param openApiSchema - The OpenAPI schema to search for the operation in.
 * @param request - The request to find the operation for.
 * @returns A tuple of the path and the operation object that matches the request.
 */
export declare function findOperationByRequest(openApiSchema: OpenAPIObject, request: CompletedRequest): [string, OperationObject] | undefined;
export declare class OpenApiProxyValidator {
    schema: OpenAPIObject | undefined;
    validators: Validator[] | undefined;
    initialize(url: string): Promise<void>;
    validate(request: CompletedRequest, response: CompletedResponse): Promise<void>;
}
