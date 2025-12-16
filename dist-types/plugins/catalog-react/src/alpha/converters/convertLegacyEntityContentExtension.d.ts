import { ExtensionDefinition } from '@backstage/frontend-plugin-api';
import { ComponentType } from 'react';
import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
/** @alpha */
export declare function convertLegacyEntityContentExtension(LegacyExtension: ComponentType<{}>, overrides?: {
    name?: string;
    filter?: string | EntityPredicate | ((entity: Entity) => boolean);
    path?: string;
    title?: string;
    /**
     * @deprecated Use the `path` param instead.
     */
    defaultPath?: [Error: `Use the 'path' override instead`];
    /**
     * @deprecated Use the `path` param instead.
     */
    defaultTitle?: [Error: `Use the 'title' override instead`];
}): ExtensionDefinition;
