interface StartAppOptions {
    verifyVersions?: boolean;
    entry: string;
    targetDir?: string;
    checksEnabled: boolean;
    configPaths: string[];
    skipOpenBrowser?: boolean;
    isModuleFederationRemote?: boolean;
    linkedWorkspace?: string;
}
export declare function startFrontend(options: StartAppOptions): Promise<void>;
export {};
