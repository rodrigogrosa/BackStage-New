import { Query200ResponseResultsInner } from '../models/Query200ResponseResultsInner.model';
/**
 * @public
 */
export interface Query200Response {
    results: Array<Query200ResponseResultsInner>;
    nextPageCursor?: string;
    previousPageCursor?: string;
    numberOfResults?: number;
}
