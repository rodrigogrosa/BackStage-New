import { RunChildProcess, RunOnOutput } from '@backstage/cli-common';
export declare const runMkdocsServer: (options: {
    port?: string;
    useDocker?: boolean;
    dockerImage?: string;
    dockerEntrypoint?: string;
    dockerOptions?: string[];
    onStdout?: RunOnOutput;
    onStderr?: RunOnOutput;
    mkdocsConfigFileName?: string;
    mkdocsParameterClean?: boolean;
    mkdocsParameterDirtyReload?: boolean;
    mkdocsParameterStrict?: boolean;
}) => RunChildProcess;
