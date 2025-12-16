/** @public */
export interface RootInstanceMetadataServicePluginInfo {
    readonly pluginId: string;
    readonly modules: ReadonlyArray<{
        moduleId: string;
    }>;
}
/** @public */
export interface RootInstanceMetadataService {
    getInstalledPlugins: () => Promise<ReadonlyArray<RootInstanceMetadataServicePluginInfo>>;
}
