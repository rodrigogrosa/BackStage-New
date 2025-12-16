interface KnipExtractionOptions {
    packageDirs: string[];
    isLocalBuild: boolean;
}
export declare function runKnipReports({ packageDirs, isLocalBuild, }: KnipExtractionOptions): Promise<void>;
export {};
