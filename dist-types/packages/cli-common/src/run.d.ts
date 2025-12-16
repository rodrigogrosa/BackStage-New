import { ChildProcess, SpawnOptions } from 'child_process';
/**
 * Callback function that can be used to receive stdout or stderr data from a child process.
 *
 * @public
 */
export type RunOnOutput = (data: Buffer) => void;
/**
 * Options for running a child process with {@link run} or related functions.
 *
 * @public
 */
export type RunOptions = Omit<SpawnOptions, 'env'> & {
    env?: Partial<NodeJS.ProcessEnv>;
    onStdout?: RunOnOutput;
    onStderr?: RunOnOutput;
    stdio?: SpawnOptions['stdio'];
};
/**
 * Child process handle returned by {@link run}.
 *
 * @public
 */
export interface RunChildProcess extends ChildProcess {
    /**
     * Waits for the child process to exit.
     *
     * @remarks
     *
     * Resolves when the process exits successfully (exit code 0) or is terminated by a signal.
     * If the process exits with a non-zero exit code, the promise is rejected with an {@link ExitCodeError}.
     *
     * @returns A promise that resolves when the process exits successfully or is terminated by a signal, or rejects on error.
     */
    waitForExit(): Promise<void>;
}
/**
 * Runs a command and returns a child process handle.
 *
 * @public
 */
export declare function run(args: string[], options?: RunOptions): RunChildProcess;
/**
 * Runs a command and returns the stdout.
 *
 * @remarks
 *
 * On error, both stdout and stderr are attached to the error object as properties.
 *
 * @public
 */
export declare function runOutput(args: string[], options?: RunOptions): Promise<string>;
/**
 * Runs a command and returns true if it exits with code 0, false otherwise.
 *
 * @public
 */
export declare function runCheck(args: string[]): Promise<boolean>;
