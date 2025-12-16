import { ElasticSearchQueryTranslator } from './engines/ElasticSearchSearchEngine';
/** @public */
export interface ElasticSearchQueryTranslatorExtensionPoint {
    setTranslator(translator: ElasticSearchQueryTranslator): void;
}
/**
 * Extension point used to customize the ElasticSearch query translator.
 *
 * @public
 */
export declare const elasticsearchTranslatorExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ElasticSearchQueryTranslatorExtensionPoint>;
/**
 * Search backend module for the Elasticsearch engine.
 *
 * @public
 */
declare const _default: import("@backstage/backend-plugin-api").BackendFeature;
export default _default;
