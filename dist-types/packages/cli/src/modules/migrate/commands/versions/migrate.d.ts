import { OptionValues } from 'commander';
declare module 'replace-in-file' {
    export default function (config: {
        files: string | string[];
        processor: (content: string, file: string) => string;
        ignore?: string | string[];
        allowEmptyPaths?: boolean;
    }): Promise<{
        file: string;
        hasChanged: boolean;
        numMatches?: number;
        numReplacements?: number;
    }[]>;
}
declare const _default: (options: OptionValues) => Promise<void>;
export default _default;
export declare function migrateMovedPackages(options?: {
    pattern?: string;
    skipCodeChanges?: boolean;
}): Promise<boolean>;
