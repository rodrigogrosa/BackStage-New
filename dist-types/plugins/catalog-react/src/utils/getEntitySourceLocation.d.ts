import { Entity } from '@backstage/catalog-model';
import { scmIntegrationsApiRef } from '@backstage/integration-react';
/** @public */
export type EntitySourceLocation = {
    locationTargetUrl: string;
    integrationType?: string;
};
/** @public */
export declare function getEntitySourceLocation(entity: Entity, scmIntegrationsApi: typeof scmIntegrationsApiRef.T): EntitySourceLocation | undefined;
