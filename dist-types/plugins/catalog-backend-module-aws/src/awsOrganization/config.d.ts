import { Config } from '@backstage/config';
/**
 * The configuration parameters for a single AWS Organization Processor
 */
export type AwsOrganizationProviderConfig = {
    /**
     * The role to assume for the processor.
     * @deprecated Use `accountId` instead.
     */
    roleArn?: string;
    /**
     * The AWS accountId
     */
    accountId?: string;
};
export declare function readAwsOrganizationConfig(config: Config): AwsOrganizationProviderConfig;
