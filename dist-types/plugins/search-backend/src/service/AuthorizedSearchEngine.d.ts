import { DocumentTypeInfo, IndexableResultSet, SearchQuery } from '@backstage/plugin-search-common';
import { QueryRequestOptions, QueryTranslator, SearchEngine } from '@backstage/plugin-search-backend-node';
import { Config } from '@backstage/config';
import { Writable } from 'stream';
import { AuthService, PermissionsService } from '@backstage/backend-plugin-api';
export declare function decodePageCursor(pageCursor?: string): {
    page: number;
};
export declare function encodePageCursor({ page }: {
    page: number;
}): string;
export declare class AuthorizedSearchEngine implements SearchEngine {
    private readonly queryLatencyBudgetMs;
    private readonly searchEngine;
    private readonly types;
    private readonly permissions;
    private readonly auth;
    constructor(searchEngine: SearchEngine, types: Record<string, DocumentTypeInfo>, permissions: PermissionsService, auth: AuthService, config: Config);
    setTranslator(translator: QueryTranslator): void;
    getIndexer(type: string): Promise<Writable>;
    query(query: SearchQuery, options: QueryRequestOptions): Promise<IndexableResultSet>;
    private filterResults;
}
