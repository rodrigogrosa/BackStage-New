import { IndexableResultSet, SearchQuery } from '@backstage/plugin-search-common';
import { SearchEngine } from '@backstage/plugin-search-backend-node';
import { Config } from '@backstage/config';
import { ElasticSearchClientOptions } from './ElasticSearchClientOptions';
import { ElasticSearchCustomIndexTemplate } from './types';
import { ElasticSearchSearchEngineIndexer } from './ElasticSearchSearchEngineIndexer';
import { LoggerService } from '@backstage/backend-plugin-api';
export type { ElasticSearchClientOptions };
/**
 * Search query that the elasticsearch engine understands.
 * @public
 */
export type ElasticSearchConcreteQuery = {
    documentTypes?: string[];
    elasticSearchQuery: Object;
    pageSize: number;
};
/**
 * Options available for the Elasticsearch specific query translator.
 * @public
 */
export type ElasticSearchQueryTranslatorOptions = {
    highlightOptions?: ElasticSearchHighlightConfig;
    queryOptions?: ElasticSearchQueryConfig;
};
/**
 * Elasticsearch specific query translator.
 * @public
 */
export type ElasticSearchQueryTranslator = (query: SearchQuery, options?: ElasticSearchQueryTranslatorOptions) => ElasticSearchConcreteQuery;
/**
 * Options for instantiate ElasticSearchSearchEngine
 * @public
 */
export type ElasticSearchOptions = {
    logger: LoggerService;
    config: Config;
    aliasPostfix?: string;
    indexPrefix?: string;
    translator?: ElasticSearchQueryTranslator;
};
/**
 * @public
 */
export type ElasticSearchHighlightOptions = {
    fragmentDelimiter?: string;
    fragmentSize?: number;
    numFragments?: number;
};
/**
 * @public
 */
export type ElasticSearchQueryConfig = {
    fuzziness?: string | number;
    prefixLength?: number;
};
/**
 * @public
 */
export type ElasticSearchHighlightConfig = {
    fragmentDelimiter: string;
    fragmentSize: number;
    numFragments: number;
    preTag: string;
    postTag: string;
};
/**
 * @public
 */
export declare class ElasticSearchSearchEngine implements SearchEngine {
    private readonly elasticSearchClientWrapper;
    private readonly highlightOptions;
    private readonly queryOptions?;
    private readonly elasticSearchClientOptions;
    private readonly aliasPostfix;
    private readonly indexPrefix;
    private readonly logger;
    private readonly batchSize;
    private readonly batchKeyField?;
    constructor(elasticSearchClientOptions: ElasticSearchClientOptions, aliasPostfix: string, indexPrefix: string, logger: LoggerService, batchSize: number, batchKeyField?: string, highlightOptions?: ElasticSearchHighlightOptions, queryOptions?: ElasticSearchQueryConfig);
    static fromConfig(options: ElasticSearchOptions): Promise<ElasticSearchSearchEngine>;
    /**
     * Create a custom search client from the derived search client configuration.
     * This need not be the same client that the engine uses internally.
     *
     * @example Instantiate an instance of an Elasticsearch client.
     *
     * ```ts
     * import { isOpenSearchCompatible } from '@backstage/plugin-search-backend-module-elasticsearch';
     * import { Client } from '@elastic/elasticsearch';
     *
     * const client = searchEngine.newClient<Client>(options => {
     *   // This type guard ensures options are compatible with either OpenSearch
     *   // or Elasticsearch client constructors.
     *   if (!isOpenSearchCompatible(options)) {
     *     return new Client(options);
     *   }
     *   throw new Error('Incompatible options provided');
     * });
     * ```
     */
    newClient<T>(create: (options: ElasticSearchClientOptions) => T): T;
    protected translator(query: SearchQuery, options?: ElasticSearchQueryTranslatorOptions): ElasticSearchConcreteQuery;
    setTranslator(translator: ElasticSearchQueryTranslator): void;
    setIndexTemplate(template: ElasticSearchCustomIndexTemplate): Promise<void>;
    getIndexer(type: string): Promise<ElasticSearchSearchEngineIndexer>;
    query(query: SearchQuery): Promise<IndexableResultSet>;
    private readonly indexSeparator;
    private getTypeFromIndex;
    private constructSearchAlias;
    private static createElasticSearchClientOptions;
    private static readIndexTemplateConfig;
}
/**
 * @public
 */
export declare function decodePageCursor(pageCursor?: string): {
    page: number;
};
export declare function encodePageCursor({ page }: {
    page: number;
}): string;
