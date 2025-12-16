import { RemoteInfo } from '../schema/openapi/generated/models';
import { JsonObject } from '@backstage/types';
/**
 *
 * @public
 * */
export type AdditionalRemoteInfo = Omit<RemoteInfo, 'name' | 'entry'>;
/**
 *
 * @public
 * */
export type FrontendRemoteResolver = {
    /**
     * Relative path to the module federation assets folder from the root folder of the plugin package.
     * Default value is `dist`.
     */
    assetsPathFromPackage?: string;
    /**
     * File name of the module federation manifest inside the module federation assets folder.
     * Default value is `mf-manifest.json`.
     */
    manifestFileName?: string;
    /**
     * Type of the remote entry returned in the RemoteInfo for this remote.
     * Default value is `manifest`.
     */
    getRemoteEntryType?: (manifestContent: JsonObject) => 'manifest' | 'javascript';
    /**
     * Additional module federation fields, which might be required if the remote entry type is 'javascript'.
     */
    getAdditionalRemoteInfo?: (manifestContent: JsonObject) => AdditionalRemoteInfo;
    /**
     * Additional module federation fields, which might be required if the remote entry type is 'javascript'.
     * @deprecated Use `getAdditionalRemoteInfo` instead.
     */
    getAdditionaRemoteInfo?: (manifestContent: JsonObject) => AdditionalRemoteInfo;
    /**
     * Overrides the list of exposed modules. By default the exposed modules are read from the manifest file.
     */
    overrideExposedModules?: (exposedModules: string[], manifestContent: JsonObject) => string[];
    /**
     * Customizes the manifest before returning it as the remote entry.
     */
    customizeManifest?: (content: JsonObject) => JsonObject;
};
/**
 *
 * @public
 * */
export type FrontendRemoteResolverProvider = {
    for(pluginName: string, pluginPackagePath: string): Partial<FrontendRemoteResolver> | undefined;
};
/**
 *
 * @public
 * */
export interface DynamicPluginsFrontendRemotesService {
    setResolverProvider(provider: FrontendRemoteResolverProvider): void;
}
/**
 * A service that serves the frontend module federation remotes,
 * and allows a plugin to customize the way remotes are served,
 * by setting a ResolverProvider.
 *
 * @public
 */
export declare const dynamicPluginsFrontendServiceRef: import("@backstage/backend-plugin-api").ServiceRef<DynamicPluginsFrontendRemotesService, "root", "singleton">;
export type FrontendRemoteResolvers = {
    default: FrontendRemoteResolver & Required<Pick<FrontendRemoteResolver, 'assetsPathFromPackage' | 'manifestFileName' | 'getRemoteEntryType'>>;
    provider?: FrontendRemoteResolverProvider;
};
export declare const frontendRemotesServerService: import("@backstage/backend-plugin-api").ServiceFactory<DynamicPluginsFrontendRemotesService, "root", "singleton">;
