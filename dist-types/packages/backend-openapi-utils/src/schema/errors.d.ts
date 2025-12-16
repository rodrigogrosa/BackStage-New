import { Operation } from './types';
import { ErrorObject } from 'ajv';
export declare class OperationError extends Error {
    constructor(operation: Operation, message: string);
}
export declare class OperationResponseError extends Error {
    constructor(operation: Operation, response: Response, message: string);
}
export declare class OperationParsingError extends OperationError {
    constructor(operation: Operation, type: string, errors: ErrorObject[]);
}
export declare class OperationParsingResponseError extends OperationResponseError {
    constructor(operation: Operation, response: Response, type: string, errors: ErrorObject[]);
}
