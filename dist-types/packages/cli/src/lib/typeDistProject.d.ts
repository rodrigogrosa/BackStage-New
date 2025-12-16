import { BackstagePackageFeatureType, PackageRole } from '@backstage/cli-node';
import { Project } from 'ts-morph';
export declare const createTypeDistProject: () => Promise<Project>;
export declare const getEntryPointDefaultFeatureType: (role: PackageRole, packageDir: string, project: Project, entryPoint: string) => BackstagePackageFeatureType | null;
