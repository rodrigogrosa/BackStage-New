import { Readable } from 'stream';
import { ElasticSearchClientOptions } from './ElasticSearchClientOptions';
import { ElasticSearchCustomIndexTemplate } from './types';
/**
 * @public
 */
export type ElasticSearchAliasAction = {
    remove: {
        index: any;
        alias: any;
    };
    add?: undefined;
} | {
    add: {
        indices: any;
        alias: any;
        index?: undefined;
    };
    remove?: undefined;
} | {
    add: {
        index: any;
        alias: any;
        indices?: undefined;
    };
    remove?: undefined;
} | undefined;
/**
 * @public
 */
export type ElasticSearchIndexAction = {
    index: {
        _index: string;
        [key: string]: any;
    };
};
/**
 * A wrapper class that exposes logical methods that are conditionally fired
 * against either a configured Elasticsearch client or a configured Opensearch
 * client.
 *
 * This is necessary because, despite its intention to be API-compatible, the
 * opensearch client does not support API key-based authentication. This is
 * also the sanest way to accomplish this while making typescript happy.
 *
 * In the future, if the differences between implementations become
 * unmaintainably divergent, we should split out the Opensearch and
 * Elasticsearch search engine implementations.
 *
 * @public
 */
export declare class ElasticSearchClientWrapper {
    private readonly elasticSearchClient;
    private readonly openSearchClient;
    private constructor();
    static fromClientOptions(options: ElasticSearchClientOptions): ElasticSearchClientWrapper;
    search(options: {
        index: string | string[];
        body: Object;
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    bulk(bulkOptions: {
        datasource: Readable;
        onDocument: (doc: any) => ElasticSearchIndexAction;
        refreshOnCompletion?: string | boolean;
    }): import("@opensearch-project/opensearch/lib/Helpers.js").BulkHelper<import("@opensearch-project/opensearch/lib/Helpers.js").BulkStats>;
    putIndexTemplate(template: ElasticSearchCustomIndexTemplate): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    listIndices(options: {
        index: string;
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    indexExists(options: {
        index: string | string[];
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<boolean, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<boolean, unknown>>;
    deleteIndex(options: {
        index: string | string[];
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    /**
     * @deprecated unused by the ElasticSearch Engine, will be removed in the future
     */
    getAliases(options: {
        aliases: string[];
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    createIndex(options: {
        index: string;
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
    updateAliases(options: {
        actions: ElasticSearchAliasAction[];
    }): import("@opensearch-project/opensearch/lib/Transport.js").TransportRequestPromise<import("@opensearch-project/opensearch").ApiResponse<Record<string, any>, unknown>> | import("@elastic/elasticsearch/lib/Transport").TransportRequestPromise<import("@elastic/elasticsearch").ApiResponse<Record<string, any>, unknown>>;
}
