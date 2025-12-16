import { AzureDevOpsCredential, PersonalAccessTokenCredential } from './config';
import { TokenCredential } from '@azure/identity';
import { AzureDevOpsCredentials, AzureDevOpsCredentialsProvider } from './types';
type CachedAzureDevOpsCredentials = AzureDevOpsCredentials & {
    expiresAt?: number;
};
/**
 * A credentials provider that caches the credentials for as long as it is valid.
 *
 * @public
 */
export declare class CachedAzureDevOpsCredentialsProvider implements AzureDevOpsCredentialsProvider {
    private readonly credential;
    azureDevOpsScope: string;
    cached: CachedAzureDevOpsCredentials | undefined;
    static fromAzureDevOpsCredential(credential: AzureDevOpsCredential): CachedAzureDevOpsCredentialsProvider;
    static fromTokenCredential(credential: TokenCredential): CachedAzureDevOpsCredentialsProvider;
    static fromPersonalAccessTokenCredential(credential: PersonalAccessTokenCredential): CachedAzureDevOpsCredentialsProvider;
    private constructor();
    getCredentials(): Promise<AzureDevOpsCredentials>;
}
export {};
