import { ScmIntegration, ScmIntegrationsFactory } from '../types';
import { HarnessIntegrationConfig } from './config';
/**
 * A Harness Code based integration.
 *
 * @public
 */
export declare class HarnessIntegration implements ScmIntegration {
    readonly config: HarnessIntegrationConfig;
    static factory: ScmIntegrationsFactory<HarnessIntegration>;
    constructor(config: HarnessIntegrationConfig);
    get type(): string;
    get title(): string;
    resolveUrl(options: {
        url: string;
        base: string;
        lineNumber?: number | undefined;
    }): string;
    resolveEditUrl(url: string): string;
}
