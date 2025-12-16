import { ScmIntegration, ScmIntegrationsFactory } from '../types';
import { GiteaIntegrationConfig } from './config';
/**
 * A Gitea based integration.
 *
 * @public
 */
export declare class GiteaIntegration implements ScmIntegration {
    readonly config: GiteaIntegrationConfig;
    static factory: ScmIntegrationsFactory<GiteaIntegration>;
    constructor(config: GiteaIntegrationConfig);
    get type(): string;
    get title(): string;
    resolveUrl(options: {
        url: string;
        base: string;
        lineNumber?: number | undefined;
    }): string;
    resolveEditUrl(url: string): string;
}
