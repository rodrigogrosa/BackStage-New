/** @public */
export interface RootSystemMetadataServicePluginInfo {
    readonly pluginId: string;
}
/** @public */
export interface RootSystemMetadataService {
    getInstalledPlugins: () => Promise<ReadonlyArray<RootSystemMetadataServicePluginInfo>>;
}
