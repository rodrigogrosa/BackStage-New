import { ScannedPluginManifest } from '../scanner';
/**
 * @public
 */
export interface ModuleLoader {
    bootstrap(backstageRoot: string, dynamicPluginPaths: string[], scannedPluginManifests?: Map<string, ScannedPluginManifest>): Promise<void>;
    load(id: string): Promise<any>;
}
