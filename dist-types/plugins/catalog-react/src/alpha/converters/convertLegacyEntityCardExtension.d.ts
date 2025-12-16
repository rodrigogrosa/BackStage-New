import { ExtensionDefinition } from '@backstage/frontend-plugin-api';
import { ComponentType } from 'react';
import { EntityPredicate } from '../predicates/types';
import { Entity } from '@backstage/catalog-model';
import { EntityCardType } from '../blueprints/extensionData';
/** @alpha */
export declare function convertLegacyEntityCardExtension(LegacyExtension: ComponentType<{}>, overrides?: {
    name?: string;
    filter?: string | EntityPredicate | ((entity: Entity) => boolean);
    type?: EntityCardType;
}): ExtensionDefinition;
