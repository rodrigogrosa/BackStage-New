import { Knex } from 'knex';
import { AnyJWK, KeyStore, StoredKey } from './types';
export declare class DatabaseKeyStore implements KeyStore {
    private readonly client;
    constructor(client: Knex);
    addKey(key: AnyJWK): Promise<void>;
    listKeys(): Promise<{
        items: StoredKey[];
    }>;
    removeKeys(kids: string[]): Promise<void>;
}
