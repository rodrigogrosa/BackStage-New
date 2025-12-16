import { PortableTemplate, PortableTemplateConfig, PortableTemplateInput } from '../types';
type ExecuteNewTemplateOptions = {
    config: PortableTemplateConfig;
    template: PortableTemplate;
    input: PortableTemplateInput;
    skipInstall?: boolean;
};
export declare function executePortableTemplate(options: ExecuteNewTemplateOptions): Promise<void>;
export {};
