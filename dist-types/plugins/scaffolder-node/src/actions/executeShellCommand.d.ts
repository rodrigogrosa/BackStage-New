import { LoggerService } from '@backstage/backend-plugin-api';
import { SpawnOptionsWithoutStdio } from 'child_process';
import { Writable } from 'stream';
/**
 * Options for {@link executeShellCommand}.
 *
 * @public
 */
export type ExecuteShellCommandOptions = {
    /** command to run */
    command: string;
    /** arguments to pass the command */
    args: string[];
    /** options to pass to spawn */
    options?: SpawnOptionsWithoutStdio;
    /** logger to capture stdout and stderr output */
    logger?: LoggerService;
    /**
     * stream to capture stdout and stderr output
     * @deprecated  please provide a logger instead.
     */
    logStream?: Writable;
};
/**
 * Run a command in a sub-process, normally a shell command.
 *
 * @public
 */
export declare function executeShellCommand(options: ExecuteShellCommandOptions): Promise<void>;
