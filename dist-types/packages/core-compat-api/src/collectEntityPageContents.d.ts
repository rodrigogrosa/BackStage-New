import { BackstagePlugin as LegacyBackstagePlugin } from '@backstage/core-plugin-api';
import { ExtensionDefinition } from '@backstage/frontend-plugin-api';
import { JSX } from 'react';
export declare function collectEntityPageContents(entityPageElement: JSX.Element, context: {
    discoverExtension(extension: ExtensionDefinition, plugin?: LegacyBackstagePlugin): void;
}): void;
