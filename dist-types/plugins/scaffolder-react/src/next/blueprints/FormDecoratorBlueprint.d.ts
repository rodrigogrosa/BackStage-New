import { ScaffolderFormDecorator } from '../extensions';
/**
 * @alpha
 * Creates extensions that are Field Extensions for the Scaffolder
 * */
export declare const FormDecoratorBlueprint: import("@backstage/frontend-plugin-api").ExtensionBlueprint<{
    kind: "scaffolder-form-decorator";
    params: {
        decorator: ScaffolderFormDecorator;
    };
    output: import("@backstage/frontend-plugin-api").ExtensionDataRef<ScaffolderFormDecorator, "scaffolder.form-decorator-loader", {}>;
    inputs: {};
    config: {};
    configInput: {};
    dataRefs: {
        formDecoratorLoader: import("@backstage/frontend-plugin-api").ConfigurableExtensionDataRef<ScaffolderFormDecorator, "scaffolder.form-decorator-loader", {}>;
    };
}>;
