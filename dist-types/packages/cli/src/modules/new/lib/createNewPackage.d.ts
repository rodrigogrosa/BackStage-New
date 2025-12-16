import { PortableTemplateConfig, PortableTemplateParams } from './types';
export type CreateNewPackageOptions = {
    preselectedTemplateId?: string;
    configOverrides: Partial<PortableTemplateConfig>;
    prefilledParams: PortableTemplateParams;
    skipInstall?: boolean;
};
export declare function createNewPackage(options: CreateNewPackageOptions): Promise<void>;
