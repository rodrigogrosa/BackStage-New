import { BackstagePlugin as LegacyBackstagePlugin } from '@backstage/core-plugin-api';
import { ExtensionDefinition } from '@backstage/frontend-plugin-api';
import { ReactNode } from 'react';
export declare function visitRouteChildren(options: {
    children: ReactNode;
    parentExtensionId: string;
    context: {
        pluginId: string;
        extensions: ExtensionDefinition[];
        getUniqueName: () => string;
        discoverPlugin: (plugin: LegacyBackstagePlugin) => void;
    };
}): void;
