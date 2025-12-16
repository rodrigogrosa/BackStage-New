import { BackstagePackage } from '@backstage/cli-node';
import { OptionValues } from 'commander';
/**
 * A mutable object representing a package.json file with potential fixes.
 */
export interface FixablePackage extends BackstagePackage {
    changed: boolean;
}
export declare function readFixablePackages(): Promise<FixablePackage[]>;
export declare function printPackageFixHint(packages: FixablePackage[]): boolean;
export declare function writeFixedPackages(packages: FixablePackage[]): Promise<void>;
export declare function fixPackageExports(pkg: FixablePackage): void;
export declare function fixSideEffects(pkg: FixablePackage): void;
export declare function createRepositoryFieldFixer(): (pkg: FixablePackage) => void;
export declare function fixPluginId(pkg: FixablePackage): void;
export declare function fixPluginPackages(pkg: FixablePackage, repoPackages: FixablePackage[]): void;
export declare function command(opts: OptionValues): Promise<void>;
