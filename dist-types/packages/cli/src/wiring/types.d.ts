import { OpaqueType } from '@internal/opaque';
export interface BackstageCommand {
    path: string[];
    description: string;
    deprecated?: boolean;
    execute: (context: {
        args: string[];
        info: {
            /**
             * The usage string of the current command, for example: "backstage-cli repo test"
             */
            usage: string;
            /**
             * The description provided for the command
             */
            description: string;
        };
    }) => Promise<void>;
}
export type CliFeature = CliPlugin;
export interface CliPlugin {
    readonly pluginId: string;
    readonly $$type: '@backstage/CliPlugin';
}
export declare const OpaqueCliPlugin: OpaqueType<{
    public: CliPlugin;
    versions: {
        readonly version: "v1";
        readonly description: string;
        init: (registry: {
            addCommand: (command: BackstageCommand) => void;
        }) => Promise<void>;
    };
}>;
