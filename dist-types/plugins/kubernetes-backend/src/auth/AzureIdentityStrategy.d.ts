import { TokenCredential } from '@azure/identity';
import { AuthenticationStrategy, AuthMetadata, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 *
 * @public
 */
export declare class AzureIdentityStrategy implements AuthenticationStrategy {
    private accessToken;
    private newTokenPromise;
    private readonly logger;
    private readonly tokenCredential;
    constructor(logger: LoggerService, tokenCredential?: TokenCredential);
    getCredential(): Promise<KubernetesCredential>;
    validateCluster(): Error[];
    private fetchNewToken;
    private tokenRequiresRefresh;
    private tokenExpired;
    presentAuthMetadata(_authMetadata: AuthMetadata): AuthMetadata;
}
