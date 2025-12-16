import { ModuleFederationOptions } from './types';
import { BackstagePackageJson } from '@backstage/cli-node';
export declare function getModuleFederationOptions(packageJson: BackstagePackageJson, packageDir: string, isModuleFederationRemote?: boolean): Promise<ModuleFederationOptions | undefined>;
