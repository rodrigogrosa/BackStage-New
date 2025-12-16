import { IconComponent } from '../icons';
/** @public */
export declare const IconBundleBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "icon-bundle";
    params: {
        icons: { [key in string]: IconComponent; };
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<{
        [x: string]: IconComponent;
    }, "core.icons", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        icons: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<{
            [x: string]: IconComponent;
        }, "core.icons", {}>;
    };
}>;
