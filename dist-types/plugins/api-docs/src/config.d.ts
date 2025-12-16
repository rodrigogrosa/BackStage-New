import { ApiEntity } from '@backstage/catalog-model';
import { ApiDefinitionWidget } from './components/ApiDefinitionCard/ApiDefinitionWidget';
/** @public */
export declare const apiDocsConfigRef: import("@backstage/frontend-plugin-api").ApiRef<ApiDocsConfig>;
/** @public */
export interface ApiDocsConfig {
    getApiDefinitionWidget: (apiEntity: ApiEntity) => ApiDefinitionWidget | undefined;
}
