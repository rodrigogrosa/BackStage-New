import { AzureDevOpsCredentials, AzureDevOpsCredentialsProvider } from './types';
import { ScmIntegrationRegistry } from '../registry';
/**
 * Default implementation of AzureDevOpsCredentialsProvider.
 * @public
 */
export declare class DefaultAzureDevOpsCredentialsProvider implements AzureDevOpsCredentialsProvider {
    private readonly providers;
    static fromIntegrations(integrations: ScmIntegrationRegistry): DefaultAzureDevOpsCredentialsProvider;
    private constructor();
    private forAzureDevOpsServerOrganization;
    private forAzureDevOpsOrganization;
    private forHost;
    getCredentials(opts: {
        url: string;
    }): Promise<AzureDevOpsCredentials | undefined>;
}
