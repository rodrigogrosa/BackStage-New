import { PackageRole, BackstagePackageFeatureType } from '@backstage/cli-node';
import { Project } from 'ts-morph';
type CreateFeatureEnvironmentOptions = {
    $$type?: BackstagePackageFeatureType;
    format?: 'DefaultExportAssignment' | 'DefaultExportFromFile' | 'DefaultExportFromFileAsDefault' | 'DefaultExportFromFileWithSibling';
    role?: PackageRole;
};
type FeatureEnvironment = {
    project: Project;
    role: PackageRole;
    dir: string;
    entryPoint: string;
};
export default function createFeatureEnvironment(options?: CreateFeatureEnvironmentOptions): FeatureEnvironment;
export {};
