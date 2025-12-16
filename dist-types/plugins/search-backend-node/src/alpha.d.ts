import { DocumentTypeInfo } from '@backstage/plugin-search-common';
import { RegisterCollatorParameters, RegisterDecoratorParameters, SearchEngine } from '@backstage/plugin-search-backend-node';
/**
 * @alpha
 * Options for the init method on {@link SearchIndexService}.
 */
export type SearchIndexServiceInitOptions = {
    searchEngine: SearchEngine;
    collators: RegisterCollatorParameters[];
    decorators: RegisterDecoratorParameters[];
};
/**
 * @alpha
 * Interface for implementation of index service.
 */
export interface SearchIndexService {
    /**
     * Initializes state in preparation for starting the search index service
     */
    init(options: SearchIndexServiceInitOptions): void;
    /**
     * Starts indexing process
     */
    start(): Promise<void>;
    /**
     * Stops indexing process
     */
    stop(): Promise<void>;
    /**
     * Returns an index types list.
     */
    getDocumentTypes(): Record<string, DocumentTypeInfo>;
}
/**
 * @alpha
 * Interface for search index registry extension point.
 */
export interface SearchIndexRegistryExtensionPoint {
    addCollator(options: RegisterCollatorParameters): void;
    addDecorator(options: RegisterDecoratorParameters): void;
}
/**
 * @alpha
 * Interface for search engine registry extension point.
 */
export interface SearchEngineRegistryExtensionPoint {
    setSearchEngine(searchEngine: SearchEngine): void;
}
/**
 * @alpha
 * Service that builds a search index.
 */
export declare const searchIndexServiceRef: import("@backstage/backend-plugin-api").ServiceRef<SearchIndexService, "plugin", "singleton">;
/**
 * @alpha
 * Extension point for register a search engine.
 */
export declare const searchEngineRegistryExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<SearchEngineRegistryExtensionPoint>;
/**
 * @alpha
 * Extension point for registering collators and decorators
 */
export declare const searchIndexRegistryExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<SearchIndexRegistryExtensionPoint>;
