import { BackstagePackage, BackstagePackageJson } from '@backstage/cli-node';
export declare const Output: {
    readonly esm: 0;
    readonly cjs: 1;
    readonly types: 2;
};
/**
 * @public
 */
export type Output = (typeof Output)[keyof typeof Output];
/**
 * @public
 */
export declare namespace Output {
    type esm = typeof Output.esm;
    type cjs = typeof Output.cjs;
    type types = typeof Output.types;
}
export type BuildOptions = {
    logPrefix?: string;
    targetDir?: string;
    packageJson?: BackstagePackageJson;
    outputs: Set<Output>;
    minify?: boolean;
    workspacePackages: BackstagePackage[];
};
