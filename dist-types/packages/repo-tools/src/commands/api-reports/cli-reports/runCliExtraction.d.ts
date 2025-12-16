interface CliExtractionOptions {
    packageDirs: string[];
    isLocalBuild: boolean;
}
export declare function runCliExtraction({ packageDirs, isLocalBuild, }: CliExtractionOptions): Promise<void>;
export {};
