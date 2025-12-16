import * as GoogleCloud from '@google-cloud/storage';
import { UrlReaderService, UrlReaderServiceReadTreeResponse, UrlReaderServiceReadUrlOptions, UrlReaderServiceReadUrlResponse, UrlReaderServiceSearchOptions, UrlReaderServiceSearchResponse } from '@backstage/backend-plugin-api';
import { ReaderFactory } from './types';
import { GoogleGcsIntegrationConfig } from '@backstage/integration';
/**
 * Implements a {@link @backstage/backend-plugin-api#UrlReaderService} for files on Google GCS.
 *
 * @public
 */
export declare class GoogleGcsUrlReader implements UrlReaderService {
    static factory: ReaderFactory;
    private readonly integration;
    private readonly storage;
    constructor(integration: GoogleGcsIntegrationConfig, storage: GoogleCloud.Storage);
    private readStreamFromUrl;
    read(url: string): Promise<Buffer>;
    readUrl(url: string, _options?: UrlReaderServiceReadUrlOptions): Promise<UrlReaderServiceReadUrlResponse>;
    readTree(): Promise<UrlReaderServiceReadTreeResponse>;
    search(url: string, options?: UrlReaderServiceSearchOptions): Promise<UrlReaderServiceSearchResponse>;
    toString(): string;
}
