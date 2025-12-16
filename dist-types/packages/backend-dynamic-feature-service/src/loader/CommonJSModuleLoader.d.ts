import { ModuleLoader } from './types';
import { LoggerService } from '@backstage/backend-plugin-api';
import { ScannedPluginManifest } from '../scanner';
/**
 * @public
 */
export type CommonJSModuleLoaderOptions = {
    logger: LoggerService;
    dynamicPluginPackageNameSuffixes?: String[];
    customResolveDynamicPackage?: (logger: LoggerService, searchedPackageName: string, scannedPluginManifests: Map<string, ScannedPluginManifest>) => string | undefined;
};
/**
 * @public
 */
export declare class CommonJSModuleLoader implements ModuleLoader {
    private module;
    readonly options: CommonJSModuleLoaderOptions;
    constructor(options: CommonJSModuleLoaderOptions);
    bootstrap(backstageRoot: string, dynamicPluginsPaths: string[], scannedPluginManifests: Map<string, ScannedPluginManifest>): Promise<void>;
    load(packagePath: string): Promise<any>;
}
