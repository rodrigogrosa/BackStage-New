import { ExtensionDefinition } from '@backstage/frontend-plugin-api';
import { ComponentType } from 'react';
/** @public */
export declare function convertLegacyPageExtension(LegacyExtension: ComponentType<{}>, overrides?: {
    name?: string;
    path?: string;
    /**
     * @deprecated Use the `path` param instead.
     */
    defaultPath?: [Error: `Use the 'path' override instead`];
}): ExtensionDefinition;
