import { BackstageCommand, CliPlugin } from './types';
export declare function createCliPlugin(options: {
    pluginId: string;
    init: (registry: {
        addCommand: (command: BackstageCommand) => void;
    }) => Promise<void>;
}): CliPlugin;
