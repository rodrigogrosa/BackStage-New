import { Location } from '@backstage/catalog-client';
import { Knex } from 'knex';
import { EntityProvider, EntityProviderConnection } from '@backstage/plugin-catalog-node';
import { LocationInput, LocationStore } from '../service/types';
import { CompoundEntityRef } from '@backstage/catalog-model';
export declare class DefaultLocationStore implements LocationStore, EntityProvider {
    private _connection;
    private readonly db;
    constructor(db: Knex);
    getProviderName(): string;
    createLocation(input: LocationInput): Promise<Location>;
    listLocations(): Promise<Location[]>;
    getLocation(id: string): Promise<Location>;
    deleteLocation(id: string): Promise<void>;
    getLocationByEntity(entityRef: CompoundEntityRef): Promise<Location>;
    private get connection();
    connect(connection: EntityProviderConnection): Promise<void>;
    private locations;
}
