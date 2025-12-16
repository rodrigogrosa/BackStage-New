import { TSDocConfigFile } from '@microsoft/tsdoc-config';
export declare function countApiReportWarnings(reportPath: string): Promise<number>;
export declare function getTsDocConfig(): Promise<TSDocConfigFile>;
interface ApiExtractionOptions {
    packageDirs: string[];
    outputDir: string;
    isLocalBuild: boolean;
    tsconfigFilePath: string;
    allowWarnings?: boolean | string[];
    omitMessages?: string[];
    validateReleaseTags?: boolean;
}
export declare function runApiExtraction({ packageDirs, outputDir, isLocalBuild, tsconfigFilePath, allowWarnings, omitMessages, validateReleaseTags, }: ApiExtractionOptions): Promise<void>;
export {};
