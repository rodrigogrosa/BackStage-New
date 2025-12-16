interface StartBackendOptions {
    targetDir: string;
    checksEnabled: boolean;
    inspectEnabled?: boolean | string;
    inspectBrkEnabled?: boolean | string;
    linkedWorkspace?: string;
    require?: string;
}
export declare function startBackend(options: StartBackendOptions): Promise<void>;
export declare function startBackendPlugin(options: StartBackendOptions): Promise<void>;
export {};
