import { Entity, LocationEntityV1alpha1 } from '@backstage/catalog-model';
import { LocationSpec } from '@backstage/plugin-catalog-common';
export declare function locationSpecToMetadataName(location: LocationSpec): string;
export declare function locationSpecToLocationEntity(opts: {
    location: LocationSpec;
    parentEntity?: Entity;
}): LocationEntityV1alpha1;
