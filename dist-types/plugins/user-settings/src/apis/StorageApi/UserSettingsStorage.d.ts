import { DiscoveryApi, ErrorApi, FetchApi, IdentityApi, StorageApi, StorageValueSnapshot } from '@backstage/core-plugin-api';
import { JsonValue, Observable } from '@backstage/types';
import { SignalApi } from '@backstage/plugin-signals-react';
/**
 * An implementation of the storage API, that uses the user-settings backend to
 * persist the data in the DB.
 *
 * @public
 */
export declare class UserSettingsStorage implements StorageApi {
    private subscribers;
    private readonly observables;
    private readonly namespace;
    private readonly fetchApi;
    private readonly discoveryApi;
    private readonly errorApi;
    private readonly identityApi;
    private readonly fallback;
    private readonly signalApi?;
    private constructor();
    static create(options: {
        fetchApi: FetchApi;
        discoveryApi: DiscoveryApi;
        errorApi: ErrorApi;
        identityApi: IdentityApi;
        signalApi?: SignalApi;
        namespace?: string;
    }): UserSettingsStorage;
    forBucket(name: string): StorageApi;
    remove(key: string): Promise<void>;
    set<T extends JsonValue>(key: string, data: T): Promise<void>;
    observe$<T extends JsonValue>(key: string): Observable<StorageValueSnapshot<T>>;
    snapshot<T extends JsonValue>(key: string): StorageValueSnapshot<T>;
    private get;
    private getFetchUrl;
    private notifyChanges;
    private isSignedIn;
}
