import { CustomErrorBase } from '@backstage/errors';
export declare class ExitCodeError extends CustomErrorBase {
    readonly code: number;
    constructor(code: number, command?: string);
}
export declare function exitWithError(error: unknown): never;
