import { ErrorError } from '../models/ErrorError.model';
import { ErrorRequest } from '../models/ErrorRequest.model';
import { ErrorResponse } from '../models/ErrorResponse.model';
export interface ModelError {
    error: ErrorError;
    request: ErrorRequest;
    response: ErrorResponse;
}
