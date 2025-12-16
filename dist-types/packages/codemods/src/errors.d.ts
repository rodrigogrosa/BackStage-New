export declare class CustomError extends Error {
    get name(): string;
}
export declare function exitWithError(error: Error): never;
