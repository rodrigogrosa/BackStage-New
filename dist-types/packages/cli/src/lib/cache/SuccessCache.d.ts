export declare class SuccessCache {
    #private;
    /**
     * Trim any occurrences of the workspace root path from the input string. This
     * is useful to ensure stable hashes that don't vary based on the workspace
     * location.
     */
    static trimPaths(input: string): string;
    constructor(name: string, basePath?: string);
    read(): Promise<Set<string>>;
    write(newEntries: Iterable<string>): Promise<void>;
}
