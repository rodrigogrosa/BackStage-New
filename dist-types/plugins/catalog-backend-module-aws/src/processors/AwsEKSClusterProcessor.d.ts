import { CatalogProcessor, CatalogProcessorEmit } from '@backstage/plugin-catalog-node';
import { LocationSpec } from '@backstage/plugin-catalog-common';
import { AWSCredentialFactory } from '../types';
import { AwsCredentialsManager } from '@backstage/integration-aws-node';
import { Config } from '@backstage/config';
import type { EksClusterEntityTransformer } from './types';
/**
 * A processor for automatic discovery of resources from EKS clusters. Handles the
 * `aws-eks` location type, and target accounts/regions of the form
 * `<accountId>/<region>`.
 *
 * @public
 */
export declare class AwsEKSClusterProcessor implements CatalogProcessor {
    private credentialsFactory?;
    private credentialsManager?;
    private readonly clusterEntityTransformer;
    static fromConfig(configRoot: Config, options?: {
        clusterEntityTransformer?: EksClusterEntityTransformer;
    }): AwsEKSClusterProcessor;
    constructor(options: {
        credentialsFactory?: AWSCredentialFactory;
        credentialsManager?: AwsCredentialsManager;
        clusterEntityTransformer?: EksClusterEntityTransformer;
    });
    getProcessorName(): string;
    readLocation(location: LocationSpec, _optional: boolean, emit: CatalogProcessorEmit): Promise<boolean>;
}
