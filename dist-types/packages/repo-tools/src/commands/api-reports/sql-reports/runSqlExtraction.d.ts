interface SqlExtractionOptions {
    packageDirs: string[];
    isLocalBuild: boolean;
}
export declare function runSqlExtraction(options: SqlExtractionOptions): Promise<void>;
export {};
