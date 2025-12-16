export type RunBackendOptions = {
    /** The directory to run the backend process in, defaults to cwd */
    targetDir?: string;
    /** relative entry point path without extension, e.g. 'src/index' */
    entry: string;
    /** Whether to forward the --inspect flag to the node process */
    inspectEnabled?: boolean | string;
    /** Whether to forward the --inspect-brk flag to the node process */
    inspectBrkEnabled?: boolean | string;
    /** Additional module to require via the --require flag to the node process */
    require?: string | string[];
    /** An external linked workspace to override module resolution towards */
    linkedWorkspace?: string;
};
export declare function runBackend(options: RunBackendOptions): Promise<() => Promise<void>>;
