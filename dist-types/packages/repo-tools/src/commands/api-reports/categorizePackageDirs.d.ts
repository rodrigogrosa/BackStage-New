export declare function categorizePackageDirs(packageDirs: string[]): Promise<{
    tsPackageDirs: string[];
    cliPackageDirs: string[];
    sqlPackageDirs: string[];
}>;
