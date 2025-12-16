import { PortableTemplate, PortableTemplateInput } from '../types';
export declare function writeTemplateContents(template: PortableTemplate, input: PortableTemplateInput): Promise<{
    targetDir: string;
}>;
export declare function injectPackageJsonInput(input: PortableTemplateInput, content: string): string;
