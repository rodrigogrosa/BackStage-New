import { CustomErrorBase } from '@backstage/errors';
export declare class UnsupportedCharsetError extends CustomErrorBase {
    name: "UnsupportedCharsetError";
    statusCode: 415;
    constructor(charset: string);
}
export declare class UnsupportedMediaTypeError extends CustomErrorBase {
    name: "UnsupportedMediaTypeError";
    statusCode: 415;
    constructor(mediaType?: string);
}
