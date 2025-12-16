import { ReaderFactory, ReadTreeResponseFactory } from './types';
import { UrlReaderService, UrlReaderServiceReadTreeOptions, UrlReaderServiceReadTreeResponse, UrlReaderServiceReadUrlOptions, UrlReaderServiceReadUrlResponse, UrlReaderServiceSearchOptions, UrlReaderServiceSearchResponse } from '@backstage/backend-plugin-api';
import { AwsCredentialsManager } from '@backstage/integration-aws-node';
import { AwsCodeCommitIntegration } from '@backstage/integration';
import { CodeCommitClient } from '@aws-sdk/client-codecommit';
export declare function parseUrl(url: string, requireGitPath?: boolean): {
    path: string;
    repositoryName: string;
    region: string;
    commitSpecifier?: string;
};
/**
 * Implements a {@link @backstage/backend-plugin-api#UrlReaderService} for AWS CodeCommit.
 *
 * @public
 */
export declare class AwsCodeCommitUrlReader implements UrlReaderService {
    static factory: ReaderFactory;
    private readonly credsManager;
    private readonly integration;
    private readonly deps;
    constructor(credsManager: AwsCredentialsManager, integration: AwsCodeCommitIntegration, deps: {
        treeResponseFactory: ReadTreeResponseFactory;
    });
    /**
     * If accessKeyId and secretAccessKey are missing, the standard credentials provider chain will be used:
     * https://docs.aws.amazon.com/AWSJavaSDK/latest/javadoc/com/amazonaws/auth/DefaultAWSCredentialsProviderChain.html
     */
    private static buildStaticCredentials;
    private static buildCredentials;
    private buildCodeCommitClient;
    readUrl(url: string, options?: UrlReaderServiceReadUrlOptions): Promise<UrlReaderServiceReadUrlResponse>;
    readTreePath(codeCommitClient: CodeCommitClient, abortSignal: any, path: string, repositoryName: string, commitSpecifier?: string, etag?: string): Promise<string[]>;
    readTree(url: string, options?: UrlReaderServiceReadTreeOptions): Promise<UrlReaderServiceReadTreeResponse>;
    search(url: string, options?: UrlReaderServiceSearchOptions): Promise<UrlReaderServiceSearchResponse>;
    toString(): string;
}
