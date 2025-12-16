import { Readable } from 'stream';
import { ReadableStream as WebReadableStream } from 'stream/web';
export declare function parseLastModified(value: string | null | undefined): Date | undefined;
export declare function responseToReadable(response: Response): Readable;
export declare function toWeb(responseBody: ReadableStream<Uint8Array>): WebReadableStream<Uint8Array>;
