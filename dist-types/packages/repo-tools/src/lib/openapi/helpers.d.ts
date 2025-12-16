export declare const getPathToFile: (directory: string, filename: string) => Promise<string>;
export declare const getRelativePathToFile: (filename: string) => Promise<string>;
export declare const assertExists: (path: string) => Promise<string>;
export declare const getPathToOpenApiSpec: (directory: string) => Promise<string>;
export declare const getPathToCurrentOpenApiSpec: () => Promise<string>;
export declare function loadAndValidateOpenApiYaml(path: string): Promise<unknown>;
export declare function toGeneratorAdditionalProperties({ initialValue, defaultValue, }: {
    initialValue?: string;
    defaultValue?: Record<string, any>;
}): string;
