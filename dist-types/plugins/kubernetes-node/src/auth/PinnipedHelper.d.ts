import { LoggerService } from '@backstage/backend-plugin-api';
import { ClusterDetails } from '../types/types';
/**
 *
 * @public
 */
export type PinnipedClientCerts = {
    key: string;
    cert: string;
    expirationTimestamp: string;
};
/**
 *
 * @public
 */
export type PinnipedParameters = {
    clusterScopedIdToken: string;
    authenticator: {
        apiGroup: string;
        kind: string;
        name: string;
    };
    tokenCredentialRequest?: {
        apiGroup?: string;
    };
};
/**
 *
 * @public
 */
export declare class PinnipedHelper {
    private readonly logger;
    constructor(logger: LoggerService);
    tokenCredentialRequest(clusterDetails: ClusterDetails, pinnipedParams: PinnipedParameters): Promise<PinnipedClientCerts>;
    private exchangeClusterTokentoClientCerts;
    private buildRequestForPinniped;
}
