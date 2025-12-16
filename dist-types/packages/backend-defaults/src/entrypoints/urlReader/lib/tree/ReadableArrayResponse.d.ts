import { UrlReaderServiceReadTreeResponse, UrlReaderServiceReadTreeResponseDirOptions, UrlReaderServiceReadTreeResponseFile } from '@backstage/backend-plugin-api';
import { FromReadableArrayOptions } from '../types';
/**
 * Wraps a array of Readable objects into a tree response reader.
 */
export declare class ReadableArrayResponse implements UrlReaderServiceReadTreeResponse {
    private read;
    private readonly stream;
    private readonly workDir;
    readonly etag: string;
    constructor(stream: FromReadableArrayOptions, workDir: string, etag: string);
    private onlyOnce;
    files(): Promise<UrlReaderServiceReadTreeResponseFile[]>;
    archive(): Promise<NodeJS.ReadableStream>;
    dir(options?: UrlReaderServiceReadTreeResponseDirOptions): Promise<string>;
}
