import { PackageInfo, PackageManager } from '../PackageManager';
import { Lockfile } from '../Lockfile';
import { YarnVersion } from './types';
import { RunOptions } from '@backstage/cli-common';
export declare class Yarn implements PackageManager {
    private readonly yarnVersion;
    constructor(yarnVersion: YarnVersion);
    static create(dir?: string): Promise<Yarn>;
    name(): string;
    version(): string;
    lockfileName(): string;
    getMonorepoPackages(): Promise<any>;
    pack(out: string, packageDir: string): Promise<void>;
    run(args: string[], options?: RunOptions): Promise<void>;
    fetchPackageInfo(): Promise<PackageInfo>;
    loadLockfile(): Promise<Lockfile>;
    parseLockfile(): Promise<Lockfile>;
    supportsBackstageVersionProtocol(): Promise<boolean>;
    toString(): string;
}
