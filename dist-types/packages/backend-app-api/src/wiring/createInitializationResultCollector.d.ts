import { RootLoggerService } from '@backstage/backend-plugin-api';
import { AllowBootFailurePredicate } from './createAllowBootFailurePredicate';
import { BackendStartupResult } from './types';
export declare function createInitializationResultCollector(options: {
    pluginIds: string[];
    logger?: RootLoggerService;
    allowBootFailurePredicate: AllowBootFailurePredicate;
}): {
    onPluginResult(pluginId: string, error?: Error): void;
    onPluginModuleResult(pluginId: string, moduleId: string, error?: Error): void;
    finalize(): BackendStartupResult;
};
