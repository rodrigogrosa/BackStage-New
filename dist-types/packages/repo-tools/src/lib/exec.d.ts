import { ExecOptions, SpawnOptions } from 'child_process';
export declare const exec: (command: string, args?: string[], options?: ExecOptions) => import("child_process").PromiseWithChild<{
    stdout: string | NonSharedBuffer;
    stderr: string | NonSharedBuffer;
}>;
export declare const spawn: (command: string, args: string[], options?: SpawnOptions) => Promise<unknown>;
