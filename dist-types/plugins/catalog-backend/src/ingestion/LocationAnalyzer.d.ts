import { ScmIntegrationRegistry } from '@backstage/integration';
import { AnalyzeLocationRequest, AnalyzeLocationResponse } from '@backstage/plugin-catalog-common';
import { LocationAnalyzer, ScmLocationAnalyzer } from '@backstage/plugin-catalog-node';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class RepoLocationAnalyzer implements LocationAnalyzer {
    private readonly logger;
    private readonly scmIntegrations;
    private readonly analyzers;
    constructor(logger: LoggerService, scmIntegrations: ScmIntegrationRegistry, analyzers: ScmLocationAnalyzer[]);
    analyzeLocation(request: AnalyzeLocationRequest): Promise<AnalyzeLocationResponse>;
}
