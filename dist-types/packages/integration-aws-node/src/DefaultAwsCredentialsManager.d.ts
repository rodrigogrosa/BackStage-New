import { AwsCredentialsManager, AwsCredentialProvider, AwsCredentialProviderOptions } from './types';
import { Config } from '@backstage/config';
/**
 * Handles the creation and caching of credential providers for AWS accounts.
 *
 * @public
 */
export declare class DefaultAwsCredentialsManager implements AwsCredentialsManager {
    static fromConfig(config: Config): DefaultAwsCredentialsManager;
    private readonly accountCredentialProviders;
    private readonly accountDefaults;
    private readonly mainAccountCredentialProvider;
    private constructor();
    /**
     * Returns an {@link AwsCredentialProvider} for a given AWS account.
     *
     * @example
     * ```ts
     * const { provider } = await getCredentialProvider({
     *   accountId: '0123456789012',
     * })
     *
     * const { provider } = await getCredentialProvider({
     *   arn: 'arn:aws:ecs:us-west-2:123456789012:service/my-http-service'
     * })
     * ```
     *
     * @param opts - the AWS account ID or AWS resource ARN
     * @returns A promise of {@link AwsCredentialProvider}.
     */
    getCredentialProvider(opts?: AwsCredentialProviderOptions): Promise<AwsCredentialProvider>;
}
