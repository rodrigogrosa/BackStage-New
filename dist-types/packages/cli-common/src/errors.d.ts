import { CustomErrorBase } from '@backstage/errors';
/**
 * Error thrown when a child process exits with a non-zero code.
 * @public
 */
export declare class ExitCodeError extends CustomErrorBase {
    readonly code: number;
    constructor(code: number, command?: string);
}
