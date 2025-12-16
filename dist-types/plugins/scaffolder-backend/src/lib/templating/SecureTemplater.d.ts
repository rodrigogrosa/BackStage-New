import { TemplateFilter, TemplateGlobal } from '@backstage/plugin-scaffolder-node';
interface SecureTemplaterOptions {
    cookiecutterCompat?: boolean;
    templateFilters?: Record<string, TemplateFilter>;
    templateGlobals?: Record<string, TemplateGlobal>;
    nunjucksConfigs?: {
        trimBlocks?: boolean;
        lstripBlocks?: boolean;
    };
}
export type SecureTemplateRenderer = (template: string, values: unknown) => string;
export declare class SecureTemplater {
    static loadRenderer(options?: SecureTemplaterOptions): Promise<SecureTemplateRenderer>;
}
export {};
