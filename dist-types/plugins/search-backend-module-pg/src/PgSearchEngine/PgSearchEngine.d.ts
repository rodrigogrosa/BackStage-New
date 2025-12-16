import { SearchEngine } from '@backstage/plugin-search-backend-node';
import { SearchQuery, IndexableResultSet } from '@backstage/plugin-search-common';
import { PgSearchEngineIndexer } from './PgSearchEngineIndexer';
import { DatabaseStore, PgSearchQuery } from '../database';
import { Config } from '@backstage/config';
import { DatabaseService, LoggerService } from '@backstage/backend-plugin-api';
/**
 * Search query that the Postgres search engine understands.
 * @public
 */
export type ConcretePgSearchQuery = {
    pgQuery: PgSearchQuery;
    pageSize: number;
};
/**
 * Options available for the Postgres specific query translator.
 * @public
 */
export type PgSearchQueryTranslatorOptions = {
    highlightOptions: PgSearchHighlightOptions;
    normalization?: number;
};
/**
 * Postgres specific query translator.
 * @public
 */
export type PgSearchQueryTranslator = (query: SearchQuery, options: PgSearchQueryTranslatorOptions) => ConcretePgSearchQuery;
/**
 * Options to instantiate PgSearchEngine
 * @public
 */
export type PgSearchOptions = {
    database: DatabaseService;
    logger?: LoggerService;
};
/**
 * Options for highlighting search terms
 * @public
 */
export type PgSearchHighlightOptions = {
    useHighlight?: boolean;
    maxWords?: number;
    minWords?: number;
    shortWord?: number;
    highlightAll?: boolean;
    maxFragments?: number;
    fragmentDelimiter?: string;
    preTag: string;
    postTag: string;
};
/** @public */
export declare class PgSearchEngine implements SearchEngine {
    private readonly logger?;
    private readonly highlightOptions;
    private readonly indexerBatchSize;
    private readonly normalization;
    private readonly databaseStore;
    /**
     * @deprecated This will be marked as private in a future release, please us fromConfig instead
     */
    constructor(databaseStore: DatabaseStore, config: Config, logger?: LoggerService);
    private getNormalizationValue;
    private evaluateBitwiseOrExpression;
    /**
     * @deprecated This will be removed in a future release, please use fromConfig instead
     */
    static from(options: {
        database: DatabaseService;
        config: Config;
        logger?: LoggerService;
    }): Promise<PgSearchEngine>;
    static fromConfig(config: Config, options: PgSearchOptions): Promise<PgSearchEngine>;
    static supported(database: DatabaseService): Promise<boolean>;
    translator(query: SearchQuery, options: PgSearchQueryTranslatorOptions): ConcretePgSearchQuery;
    setTranslator(translator: PgSearchQueryTranslator): void;
    getIndexer(type: string): Promise<PgSearchEngineIndexer>;
    query(query: SearchQuery): Promise<IndexableResultSet>;
}
export declare function decodePageCursor(pageCursor?: string): {
    page: number;
};
export declare function encodePageCursor({ page }: {
    page: number;
}): string;
