import { Request } from 'express';
import { ParsedMediaType } from 'content-type';
/**
 * @public
 */
export type HttpBodyParsed = {
    bodyParsed: any;
    bodyBuffer: Buffer;
    encoding: string;
};
/**
 * @public
 */
export type HttpBodyParser = (request: Request, parsedMediaType: ParsedMediaType, topic: string) => Promise<HttpBodyParsed>;
