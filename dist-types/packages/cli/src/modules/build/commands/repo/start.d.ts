import { BackstagePackage } from '@backstage/cli-node';
type CommandOptions = {
    plugin: string[];
    config: string[];
    inspect?: boolean | string;
    inspectBrk?: boolean | string;
    require?: string;
    link?: string;
};
export declare function command(namesOrPaths: string[], options: CommandOptions): Promise<void>;
export declare function findTargetPackages(namesOrPaths: string[], pluginIds: string[]): Promise<BackstagePackage[]>;
export {};
