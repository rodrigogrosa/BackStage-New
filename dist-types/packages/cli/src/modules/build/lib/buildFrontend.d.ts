interface BuildAppOptions {
    targetDir: string;
    writeStats: boolean;
    configPaths: string[];
    isModuleFederationRemote?: true;
    webpack?: typeof import('webpack');
}
export declare function buildFrontend(options: BuildAppOptions): Promise<void>;
export {};
