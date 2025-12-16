import { ValidationError } from '../models/ValidationError.model';
/**
 * @public
 */
export interface Scaffold400Response {
    errors: Array<ValidationError>;
}
