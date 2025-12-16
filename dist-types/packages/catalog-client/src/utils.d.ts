import { QueryEntitiesInitialRequest } from './types/api';
export declare function isQueryEntitiesInitialRequest(request: QueryEntitiesInitialRequest): request is QueryEntitiesInitialRequest;
/**
 * Takes a set of entity refs, and splits them into chunks (groups) such that
 * the total string length in each chunk does not exceed the default Express.js
 * request body limit of 100 kB (with some margin) when JSON encoded as an
 * array.
 */
export declare function splitRefsIntoChunks(refs: string[], options?: {
    maxCountPerChunk?: number;
    maxStringLengthPerChunk?: number;
    extraStringLengthPerRef?: number;
}): string[][];
