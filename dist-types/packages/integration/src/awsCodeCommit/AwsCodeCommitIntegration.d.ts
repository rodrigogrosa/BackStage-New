import { ScmIntegration, ScmIntegrationsFactory } from '../types';
import { AwsCodeCommitIntegrationConfig } from './config';
/**
 * Integrates with AWS CodeCommit.
 *
 * @public
 */
export declare class AwsCodeCommitIntegration implements ScmIntegration {
    private readonly integrationConfig;
    static factory: ScmIntegrationsFactory<AwsCodeCommitIntegration>;
    get type(): string;
    get config(): AwsCodeCommitIntegrationConfig;
    get title(): string;
    constructor(integrationConfig: AwsCodeCommitIntegrationConfig);
    resolveUrl(options: {
        url: string;
        base: string;
        lineNumber?: number | undefined;
    }): string;
    resolveEditUrl(url: string): string;
}
/**
 * Takes a CodeCommit URL and replaces the type part (blob, tree etc).
 *
 * @param url - The original URL
 * @param type - The desired type, e.g. 'blob', 'edit'
 * @public
 */
export declare function replaceCodeCommitUrlType(url: string, repositoryName: string, type: 'browse' | 'edit'): string;
