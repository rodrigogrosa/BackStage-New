import { RateLimitInfo, ScmIntegration, ScmIntegrationsFactory } from '../types';
import { GithubIntegrationConfig } from './config';
import { ConsumedResponse } from '@backstage/errors';
/**
 * A GitHub based integration.
 *
 * @public
 */
export declare class GithubIntegration implements ScmIntegration {
    private readonly integrationConfig;
    static factory: ScmIntegrationsFactory<GithubIntegration>;
    constructor(integrationConfig: GithubIntegrationConfig);
    get type(): string;
    get title(): string;
    get config(): GithubIntegrationConfig;
    resolveUrl(options: {
        url: string;
        base: string;
        lineNumber?: number;
    }): string;
    resolveEditUrl(url: string): string;
    parseRateLimitInfo(response: ConsumedResponse): RateLimitInfo;
}
/**
 * Takes a GitHub URL and replaces the type part (blob, tree etc).
 *
 * @param url - The original URL
 * @param type - The desired type, e.g. "blob"
 * @public
 */
export declare function replaceGithubUrlType(url: string, type: 'blob' | 'tree' | 'edit'): string;
