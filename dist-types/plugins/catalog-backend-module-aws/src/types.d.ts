import { AwsCredentialIdentity } from '@aws-sdk/types';
/**
 * A factory for providing user-specified AWS credentials for a given AWS account.
 *
 * @public
 */
export type AWSCredentialFactory = (awsAccountId: string) => Promise<AwsCredentialIdentity>;
