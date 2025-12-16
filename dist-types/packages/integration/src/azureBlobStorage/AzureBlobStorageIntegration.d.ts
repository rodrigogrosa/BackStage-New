import { ScmIntegration, ScmIntegrationsFactory } from '../types';
import { AzureBlobStorageIntegrationConfig } from './config';
/**
 * Microsoft Azure Blob storage based integration.
 *
 * @public
 */
export declare class AzureBlobStorageIntergation implements ScmIntegration {
    private readonly integrationConfig;
    static factory: ScmIntegrationsFactory<AzureBlobStorageIntergation>;
    get type(): string;
    get title(): string;
    get config(): AzureBlobStorageIntegrationConfig;
    constructor(integrationConfig: AzureBlobStorageIntegrationConfig);
    resolveUrl(options: {
        url: string;
        base: string;
        lineNumber?: number | undefined;
    }): string;
    resolveEditUrl(url: string): string;
}
