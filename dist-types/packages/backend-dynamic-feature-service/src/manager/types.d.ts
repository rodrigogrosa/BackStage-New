import { BackendFeature } from '@backstage/backend-plugin-api';
import { PackagePlatform, PackageRole } from '@backstage/cli-node';
import { ScannedPluginPackage } from '../scanner';
/**
 * @public
 */
export interface DynamicPluginProvider extends FrontendPluginProvider, BackendPluginProvider {
    plugins(options?: {
        includeFailed?: boolean;
    }): DynamicPlugin[];
    getScannedPackage(plugin: DynamicPlugin): ScannedPluginPackage;
}
/**
 * @public
 */
export interface BackendPluginProvider {
    backendPlugins(options?: {
        includeFailed?: boolean;
    }): BackendDynamicPlugin[];
}
/**
 * @public
 */
export interface FrontendPluginProvider {
    frontendPlugins(options?: {
        includeFailed?: boolean;
    }): FrontendDynamicPlugin[];
}
/**
 * @public
 */
export interface BaseDynamicPlugin {
    name: string;
    version: string;
    role: PackageRole;
    platform: PackagePlatform;
    failure?: string;
}
/**
 * @public
 */
export type DynamicPlugin = FrontendDynamicPlugin | BackendDynamicPlugin;
/**
 * @public
 */
export interface FrontendDynamicPlugin extends BaseDynamicPlugin {
    platform: 'web';
}
/**
 * @public
 */
export interface BackendDynamicPlugin extends BaseDynamicPlugin {
    platform: 'node';
    installer?: BackendDynamicPluginInstaller;
}
/**
 * @public
 */
export type BackendDynamicPluginInstaller = NewBackendPluginInstaller;
/**
 * @public
 */
export interface NewBackendPluginInstaller {
    kind: 'new';
    install(): BackendFeature | BackendFeature[];
}
/**
 * @public
 */
export declare function isBackendDynamicPluginInstaller(obj: any): obj is BackendDynamicPluginInstaller;
