import { PackageRole } from '@backstage/cli-node';
export declare function resolveEntryPath(entrypoint: string | undefined, targetDir: string): string;
export declare function startPackage(options: {
    role: PackageRole;
    entrypoint?: string;
    targetDir: string;
    configPaths: string[];
    checksEnabled: boolean;
    inspectEnabled?: boolean | string;
    inspectBrkEnabled?: boolean | string;
    linkedWorkspace?: string;
    require?: string;
}): Promise<void>;
