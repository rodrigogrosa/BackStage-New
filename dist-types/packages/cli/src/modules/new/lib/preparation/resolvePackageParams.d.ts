import { PortableTemplateInputRoleParams } from '../types';
export type ResolvePackageParamsOptions = {
    roleParams: PortableTemplateInputRoleParams;
    pluginInfix: string;
    packagePrefix: string;
};
export type PortableTemplatePackageInfo = {
    packageName: string;
    packagePath: string;
};
export declare function resolvePackageParams(options: ResolvePackageParamsOptions): PortableTemplatePackageInfo;
