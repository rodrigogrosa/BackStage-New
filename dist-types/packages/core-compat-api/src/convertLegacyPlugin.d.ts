import { BackstagePlugin as LegacyBackstagePlugin } from '@backstage/core-plugin-api';
import { ExtensionDefinition, FrontendPlugin as NewBackstagePlugin } from '@backstage/frontend-plugin-api';
/** @public */
export declare function convertLegacyPlugin(legacyPlugin: LegacyBackstagePlugin, options: {
    extensions: ExtensionDefinition[];
}): NewBackstagePlugin;
