import { UrlReaderServiceReadTreeResponse, UrlReaderServiceReadTreeResponseDirOptions, UrlReaderServiceReadTreeResponseFile } from '@backstage/backend-plugin-api';
import { Readable } from 'stream';
/**
 * Wraps a tar archive stream into a tree response reader.
 */
export declare class TarArchiveResponse implements UrlReaderServiceReadTreeResponse {
    private read;
    private readonly stream;
    private readonly subPath;
    private readonly workDir;
    readonly etag: string;
    private readonly filter?;
    private readonly stripFirstDirectory;
    constructor(stream: Readable, subPath: string, workDir: string, etag: string, filter?: (path: string, info: {
        size: number;
    }) => boolean, stripFirstDirectory?: boolean);
    private onlyOnce;
    files(): Promise<UrlReaderServiceReadTreeResponseFile[]>;
    archive(): Promise<Readable>;
    dir(options?: UrlReaderServiceReadTreeResponseDirOptions): Promise<string>;
}
