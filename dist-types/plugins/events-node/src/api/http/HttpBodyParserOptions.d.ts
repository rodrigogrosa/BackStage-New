import { HttpBodyParser } from './body-parser';
/**
 * @public
 */
export interface HttpBodyParserOptions {
    contentType: string;
    parser: HttpBodyParser;
}
