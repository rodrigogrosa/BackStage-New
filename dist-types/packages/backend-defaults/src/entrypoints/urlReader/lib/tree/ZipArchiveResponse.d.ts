import { UrlReaderServiceReadTreeResponse, UrlReaderServiceReadTreeResponseDirOptions, UrlReaderServiceReadTreeResponseFile } from '@backstage/backend-plugin-api';
import { Readable } from 'stream';
/**
 * Wraps a zip archive stream into a tree response reader.
 */
export declare class ZipArchiveResponse implements UrlReaderServiceReadTreeResponse {
    private read;
    private readonly stream;
    private readonly subPath;
    private readonly workDir;
    readonly etag: string;
    private readonly filter?;
    constructor(stream: Readable, subPath: string, workDir: string, etag: string, filter?: (path: string, info: {
        size: number;
    }) => boolean);
    private onlyOnce;
    private getInnerPath;
    private shouldBeIncluded;
    private streamToTemporaryFile;
    private forEveryZipEntry;
    files(): Promise<UrlReaderServiceReadTreeResponseFile[]>;
    archive(): Promise<Readable>;
    dir(options?: UrlReaderServiceReadTreeResponseDirOptions): Promise<string>;
}
