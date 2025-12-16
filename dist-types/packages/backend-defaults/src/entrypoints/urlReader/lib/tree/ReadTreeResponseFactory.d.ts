import { Config } from '@backstage/config';
import { ReadTreeResponseFactoryOptions, ReadTreeResponseFactory, FromReadableArrayOptions } from '../types';
import { UrlReaderServiceReadTreeResponse } from '@backstage/backend-plugin-api';
export declare class DefaultReadTreeResponseFactory implements ReadTreeResponseFactory {
    static create(options: {
        config: Config;
    }): DefaultReadTreeResponseFactory;
    private readonly workDir;
    constructor(workDir: string);
    fromTarArchive(options: ReadTreeResponseFactoryOptions & {
        stripFirstDirectory?: boolean;
    }): Promise<UrlReaderServiceReadTreeResponse>;
    fromZipArchive(options: ReadTreeResponseFactoryOptions): Promise<UrlReaderServiceReadTreeResponse>;
    fromReadableArray(options: FromReadableArrayOptions): Promise<UrlReaderServiceReadTreeResponse>;
}
