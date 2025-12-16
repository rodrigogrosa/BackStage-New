import { UrlReaderServiceReadTreeOptions, UrlReaderServiceReadTreeResponse, UrlReaderServiceReadUrlOptions, UrlReaderServiceReadUrlResponse, UrlReaderServiceSearchOptions, UrlReaderServiceSearchResponse, UrlReaderService } from '@backstage/backend-plugin-api';
import { UrlReaderPredicateTuple } from './types';
/**
 * A UrlReaderService implementation that selects from a set of readers
 * based on a predicate tied to each reader.
 */
export declare class UrlReaderPredicateMux implements UrlReaderService {
    private readonly readers;
    register(tuple: UrlReaderPredicateTuple): void;
    readUrl(url: string, options?: UrlReaderServiceReadUrlOptions): Promise<UrlReaderServiceReadUrlResponse>;
    readTree(url: string, options?: UrlReaderServiceReadTreeOptions): Promise<UrlReaderServiceReadTreeResponse>;
    search(url: string, options?: UrlReaderServiceSearchOptions): Promise<UrlReaderServiceSearchResponse>;
    toString(): string;
}
