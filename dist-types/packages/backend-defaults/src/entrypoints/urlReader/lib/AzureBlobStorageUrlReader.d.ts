import { ReaderFactory, ReadTreeResponseFactory } from './types';
import { AzureBlobStorageIntergation, AzureCredentialsManager } from '@backstage/integration';
import { UrlReaderService, UrlReaderServiceReadTreeOptions, UrlReaderServiceReadTreeResponse, UrlReaderServiceReadUrlOptions, UrlReaderServiceReadUrlResponse, UrlReaderServiceSearchOptions, UrlReaderServiceSearchResponse } from '@backstage/backend-plugin-api';
export declare function parseUrl(url: string): {
    path: string;
    container: string;
};
/**
 * Implements a {@link @backstage/backend-plugin-api#UrlReaderService} for Azure storage accounts urls.
 *
 * @public
 */
export declare class AzureBlobStorageUrlReader implements UrlReaderService {
    static factory: ReaderFactory;
    private readonly credsManager;
    private readonly integration;
    private readonly deps;
    constructor(credsManager: AzureCredentialsManager, integration: AzureBlobStorageIntergation, deps: {
        treeResponseFactory: ReadTreeResponseFactory;
    });
    private createContainerClient;
    read(url: string): Promise<Buffer>;
    readUrl(url: string, options?: UrlReaderServiceReadUrlOptions): Promise<UrlReaderServiceReadUrlResponse>;
    readTree(url: string, options?: UrlReaderServiceReadTreeOptions): Promise<UrlReaderServiceReadTreeResponse>;
    search(url: string, options?: UrlReaderServiceSearchOptions): Promise<UrlReaderServiceSearchResponse>;
    toString(): string;
}
