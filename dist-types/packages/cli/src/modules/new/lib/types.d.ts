export type PortableTemplateConfig = {
    /**
     * The pointers to templates that can be used.
     */
    templatePointers: PortableTemplatePointer[];
    /**
     * Whether the default set of templates are being used or not.
     */
    isUsingDefaultTemplates: boolean;
    license: string;
    version: string;
    private: boolean;
    publishRegistry?: string;
    packageNamePrefix: string;
    packageNamePluginInfix: string;
};
export declare const TEMPLATE_FILE_NAME = "portable-template.yaml";
export type PortableTemplatePointer = {
    name: string;
    description?: string;
    target: string;
};
export declare const TEMPLATE_ROLES: readonly ["web-library", "node-library", "common-library", "plugin-web-library", "plugin-node-library", "plugin-common-library", "frontend-plugin", "frontend-plugin-module", "backend-plugin", "backend-plugin-module"];
export type PortableTemplateRole = (typeof TEMPLATE_ROLES)[number];
export type PortableTemplateFile = {
    path: string;
    content: string;
    syntax?: 'handlebars';
};
export type PortableTemplate = {
    name: string;
    role: PortableTemplateRole;
    files: PortableTemplateFile[];
    values: Record<string, string>;
};
export type PortableTemplateParams = {
    [KName in string]?: string | number | boolean;
};
export type PortableTemplateInputRoleParams = {
    role: 'web-library' | 'node-library' | 'common-library';
    name: string;
} | {
    role: 'plugin-web-library' | 'plugin-node-library' | 'plugin-common-library' | 'frontend-plugin' | 'backend-plugin';
    pluginId: string;
} | {
    role: 'frontend-plugin-module' | 'backend-plugin-module';
    pluginId: string;
    moduleId: string;
};
export type PortableTemplateInput = {
    roleParams: PortableTemplateInputRoleParams;
    owner?: string;
    license: string;
    version: string;
    private: boolean;
    publishRegistry?: string;
    packageName: string;
    packagePath: string;
};
