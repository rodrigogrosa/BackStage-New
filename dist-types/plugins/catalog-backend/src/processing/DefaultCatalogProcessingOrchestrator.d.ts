import { EntityPolicy } from '@backstage/catalog-model';
import { ScmIntegrationRegistry } from '@backstage/integration';
import { CatalogProcessor, CatalogProcessorParser } from '@backstage/plugin-catalog-node';
import { CatalogProcessingOrchestrator, EntityProcessingRequest, EntityProcessingResult } from './types';
import { CatalogRulesEnforcer } from '../ingestion/CatalogRules';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class DefaultCatalogProcessingOrchestrator implements CatalogProcessingOrchestrator {
    private readonly options;
    constructor(options: {
        processors: CatalogProcessor[];
        integrations: ScmIntegrationRegistry;
        logger: LoggerService;
        parser: CatalogProcessorParser;
        policy: EntityPolicy;
        rulesEnforcer: CatalogRulesEnforcer;
    });
    process(request: EntityProcessingRequest): Promise<EntityProcessingResult>;
    private processSingleEntity;
    private runPreProcessStep;
    /**
     * Enforce entity policies making sure that entities conform to a general schema
     */
    private runPolicyStep;
    /**
     * Validate the given entity
     */
    private runValidateStep;
    /**
     * Backwards compatible processing of location entities
     */
    private runSpecialLocationStep;
    /**
     * Main processing step of the entity
     */
    private runPostProcessStep;
}
