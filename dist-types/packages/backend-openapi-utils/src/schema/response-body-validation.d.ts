import { JsonObject } from '@backstage/types';
import { Operation, ParserOptions, ResponseParser } from './types';
import Ajv from 'ajv';
declare class DisabledResponseBodyParser implements ResponseParser<JsonObject | undefined> {
    operation: Operation;
    constructor(operation: Operation);
    parse(response: Response): Promise<JsonObject | undefined>;
}
export declare class ResponseBodyParser implements ResponseParser<JsonObject | undefined> {
    operation: Operation;
    ajv: Ajv;
    static fromOperation(operation: Operation, options: ParserOptions): DisabledResponseBodyParser | ResponseBodyParser;
    constructor(operation: Operation, options: ParserOptions);
    parse(response: Response): Promise<JsonObject | undefined>;
    private findResponseSchema;
}
export {};
