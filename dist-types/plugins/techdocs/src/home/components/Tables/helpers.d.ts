import { Entity } from '@backstage/catalog-model';
import { ConfigApi, RouteFunc } from '@backstage/core-plugin-api';
type getRouteFunc = RouteFunc<{
    namespace: string;
    kind: string;
    name: string;
}>;
export declare function entitiesToDocsMapper(entities: Entity[], getRouteToReaderPageFor: getRouteFunc, config: ConfigApi): {
    entity: Entity;
    resolved: {
        docsUrl: string;
        ownedByRelations: import("@backstage/catalog-model").CompoundEntityRef[];
        ownedByRelationsTitle: string;
    };
}[];
export {};
