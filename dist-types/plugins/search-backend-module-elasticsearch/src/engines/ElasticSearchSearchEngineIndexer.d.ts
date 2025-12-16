import { BatchSearchEngineIndexer } from '@backstage/plugin-search-backend-node';
import { ElasticSearchClientWrapper } from './ElasticSearchClientWrapper';
import { IndexableDocument } from '@backstage/plugin-search-common';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Options for instantiate ElasticSearchSearchEngineIndexer
 * @public
 */
export type ElasticSearchSearchEngineIndexerOptions = {
    type: string;
    indexPrefix: string;
    indexSeparator: string;
    alias: string;
    logger: LoggerService;
    elasticSearchClientWrapper: ElasticSearchClientWrapper;
    batchSize: number;
    batchKeyField?: string;
    skipRefresh?: boolean;
};
/**
 * Elasticsearch specific search engine indexer.
 * @public
 */
export declare class ElasticSearchSearchEngineIndexer extends BatchSearchEngineIndexer {
    private processed;
    private removableIndices;
    private readonly startTimestamp;
    private readonly type;
    readonly indexName: string;
    private readonly indexPrefix;
    private readonly indexSeparator;
    private readonly alias;
    private readonly logger;
    private readonly sourceStream;
    private readonly elasticSearchClientWrapper;
    private configuredBatchSize;
    private bulkResult;
    private bulkClientError?;
    constructor(options: ElasticSearchSearchEngineIndexerOptions);
    initialize(): Promise<void>;
    index(documents: IndexableDocument[]): Promise<void>;
    finalize(): Promise<void>;
    /**
     * Ensures that the number of documents sent over the wire to ES matches the
     * number of documents this stream has received so far. This helps manage
     * backpressure in other parts of the indexing pipeline.
     */
    private isReady;
    private constructIndexName;
}
