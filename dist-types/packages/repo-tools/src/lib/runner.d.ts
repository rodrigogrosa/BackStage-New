export declare function runner(paths: string[], command: (dir: string, options?: {
    port: number;
}) => Promise<void>, options?: {
    concurrencyLimit: number;
    startingPort?: number;
}): Promise<{
    relativeDir: string;
    resultText: string;
}[]>;
export declare function block(): Promise<unknown>;
