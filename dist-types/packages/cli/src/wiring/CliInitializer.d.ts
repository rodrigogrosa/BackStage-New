import { CliFeature } from './types';
type UninitializedFeature = CliFeature | Promise<{
    default: CliFeature;
}>;
export declare class CliInitializer {
    #private;
    private graph;
    private commandRegistry;
    add(feature: UninitializedFeature): void;
    /**
     * Actually parse argv and pass it to the command.
     */
    run(): Promise<void>;
}
export {};
