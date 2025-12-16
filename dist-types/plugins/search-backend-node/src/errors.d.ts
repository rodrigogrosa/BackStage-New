/**
 *  Failed to query documents for index that does not exist.
 *  @public
 */
export declare class MissingIndexError extends Error {
    /**
     * An inner error that caused this error to be thrown, if any.
     */
    readonly cause?: Error | undefined;
    constructor(message?: string, cause?: Error | unknown);
}
