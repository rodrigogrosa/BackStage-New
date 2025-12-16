import { TranslationMessages, TranslationResource } from '../translation';
/**
 * Creates an extension that adds translations to your app.
 *
 * @public
 */
export declare const TranslationBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "translation";
    params: {
        resource: TranslationResource | TranslationMessages;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<TranslationResource<string> | TranslationMessages<string, {
        [x: string]: string;
    }, boolean>, "core.translation.translation", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        translation: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<TranslationResource<string> | TranslationMessages<string, {
            [x: string]: string;
        }, boolean>, "core.translation.translation", {}>;
    };
}>;
