import { GithubCredentialsProvider } from '@backstage/integration';
import { AnalyzeOptions, CatalogService, ScmLocationAnalyzer } from '@backstage/plugin-catalog-node';
import { Config } from '@backstage/config';
import { AuthService } from '@backstage/backend-plugin-api';
/** @public */
export type GithubLocationAnalyzerOptions = {
    config: Config;
    auth: AuthService;
    githubCredentialsProvider?: GithubCredentialsProvider;
    catalog: CatalogService;
};
/** @public */
export declare class GithubLocationAnalyzer implements ScmLocationAnalyzer {
    private readonly catalogClient;
    private readonly githubCredentialsProvider;
    private readonly integrations;
    private readonly auth;
    constructor(options: GithubLocationAnalyzerOptions);
    supports(url: string): boolean;
    analyze(options: AnalyzeOptions): Promise<{
        existing: {
            location: {
                type: string;
                target: string;
            };
            isRegistered: boolean;
            entity: import("@backstage/catalog-model").Entity;
        }[];
    }>;
}
