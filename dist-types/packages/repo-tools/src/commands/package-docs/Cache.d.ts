import { Lockfile } from '@backstage/cli-node';
interface CacheEntry {
    hash: string;
    packageName: string;
    restoreTo: string;
    version: string;
}
export declare class PackageDocsCache {
    private keyCache;
    private readonly lockfile;
    private readonly cache;
    private readonly baseDirectory;
    constructor(lockfile: Lockfile, cache: Map<string, CacheEntry>, baseDirectory: string);
    static loadAsync(baseDirectory: string, lockfile: Lockfile): Promise<PackageDocsCache>;
    directoryToName(directory: string): Promise<any>;
    private toKey;
    has(pkg: string): Promise<boolean>;
    restore(pkg: string): Promise<void>;
    write(pkg: string, contentDirectory: string): Promise<void>;
}
export {};
