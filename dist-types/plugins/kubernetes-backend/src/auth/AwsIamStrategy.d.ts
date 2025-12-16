import { Config } from '@backstage/config';
import { AuthMetadata, AuthenticationStrategy, ClusterDetails, KubernetesCredential } from '@backstage/plugin-kubernetes-node';
/**
 *
 * @public
 */
export type SigningCreds = {
    accessKeyId: string | undefined;
    secretAccessKey: string | undefined;
    sessionToken: string | undefined;
};
/**
 *
 * @public
 */
export declare class AwsIamStrategy implements AuthenticationStrategy {
    private readonly credsManager;
    constructor(opts: {
        config: Config;
    });
    getCredential(clusterDetails: ClusterDetails): Promise<KubernetesCredential>;
    validateCluster(): Error[];
    private getBearerToken;
    presentAuthMetadata(_authMetadata: AuthMetadata): AuthMetadata;
}
