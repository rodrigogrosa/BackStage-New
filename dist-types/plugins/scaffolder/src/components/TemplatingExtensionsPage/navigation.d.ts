import { ListTemplatingExtensionsResponse } from '@backstage/plugin-scaffolder-react';
declare const kinds: readonly ["filter", "function", "value"];
export type ExtensionKind = (typeof kinds)[number];
export type Extension = {
    kind: ExtensionKind;
    name: string;
};
export declare const listTemplatingExtensions: (data: Partial<Pick<ListTemplatingExtensionsResponse, "filters">> & Partial<{
    globals: Partial<ListTemplatingExtensionsResponse["globals"]>;
}>) => Extension[];
export declare const renderFragment: (e: Extension) => string;
export declare const parseFragment: (fragment: string) => Extension;
export {};
