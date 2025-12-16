import { PortableTemplateConfig } from '../types';
type LoadConfigOptions = {
    packagePath?: string;
    overrides?: Partial<PortableTemplateConfig>;
};
export declare function loadPortableTemplateConfig(options?: LoadConfigOptions): Promise<PortableTemplateConfig>;
export {};
