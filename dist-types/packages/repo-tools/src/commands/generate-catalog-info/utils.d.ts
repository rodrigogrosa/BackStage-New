import fs from 'fs';
import { Package } from '@manypkg/get-packages';
import { BackstagePackageJson as BackstagePackageJsonActual, PackageRole } from '@backstage/cli-node';
export declare const readFile: typeof fs.readFile.__promisify__;
export declare const writeFile: typeof fs.writeFile.__promisify__;
export type BackstagePackageJson = BackstagePackageJsonActual & {
    description?: string;
    backstage: {
        role: PackageRole;
    };
};
export declare function isBackstagePackage(packageJson: Package['packageJson']): packageJson is BackstagePackageJson;
export declare const isRejected: (input: PromiseSettledResult<unknown>) => input is PromiseRejectedResult;
export declare const isFulfilled: <T>(input: PromiseSettledResult<T>) => input is PromiseFulfilledResult<T>;
/**
 * Generates a suitable entity name from a package name by slugifying the given package name.
 *
 * @param packageName - The package name to generate an entity name from.
 * @returns The generated entity name, a slugified version of the package name.
 */
export declare const safeEntityName: (packageName: string) => string;
