interface BuildBackendOptions {
    targetDir: string;
    skipBuildDependencies: boolean;
    configPaths?: string[];
    minify?: boolean;
}
export declare function buildBackend(options: BuildBackendOptions): Promise<void>;
export {};
