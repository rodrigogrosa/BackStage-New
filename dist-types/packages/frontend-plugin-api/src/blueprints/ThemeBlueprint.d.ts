import { AppTheme } from '../apis/definitions/AppThemeApi';
/**
 * Creates an extension that adds/replaces an app theme.
 *
 * @public
 */
export declare const ThemeBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "theme";
    params: {
        theme: AppTheme;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<AppTheme, "core.theme.theme", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        theme: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<AppTheme, "core.theme.theme", {}>;
    };
}>;
