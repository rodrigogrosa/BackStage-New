import { CompletedRequest, CompletedResponse } from 'mockttp';
import { ErrorObject } from 'ajv';
export declare function mockttpToFetchRequest(request: CompletedRequest): Request;
export declare function mockttpToFetchResponse(response: CompletedResponse): Response;
export declare function humanifyAjvError(error: ErrorObject): string | undefined;
