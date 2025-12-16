/**
 * Waits for fn() to be true
 * Checks every 100ms
 * .cancel() is available
 * @returns Promise of resolution
 */
export declare function waitFor(fn: () => boolean, maxSeconds?: number): Promise<void>;
export declare function print(msg: string): boolean;
