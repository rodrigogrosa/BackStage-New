import { ComponentType } from 'react';
import { TechDocsAddonOptions } from './types';
/** @alpha */
export type { TechDocsAddonOptions, TechDocsAddonLocations } from './types';
/** @alpha */
export declare const techDocsAddonDataRef: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<TechDocsAddonOptions, "techdocs.addon", {}>;
/**
 * Creates an extension to add addons to the TechDocs standalone reader and entity pages.
 * @alpha
 */
export declare const AddonBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "addon";
    params: TechDocsAddonOptions;
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<TechDocsAddonOptions, "techdocs.addon", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        addon: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<TechDocsAddonOptions, "techdocs.addon", {}>;
    };
}>;
/** @alpha */
export declare const attachTechDocsAddonComponentData: <P>(techDocsAddon: ComponentType<P>, data: TechDocsAddonOptions) => void;
