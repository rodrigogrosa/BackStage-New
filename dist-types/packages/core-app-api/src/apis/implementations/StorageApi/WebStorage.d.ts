import { StorageApi, StorageValueSnapshot, ErrorApi } from '@backstage/core-plugin-api';
import { JsonValue, Observable } from '@backstage/types';
export declare const buckets: Map<string, WebStorage>;
/**
 * An implementation of the storage API, that uses the browser's local storage.
 *
 * @public
 */
export declare class WebStorage implements StorageApi {
    private readonly namespace;
    private readonly errorApi;
    constructor(namespace: string, errorApi: ErrorApi);
    private static hasSubscribed;
    static create(options: {
        errorApi: ErrorApi;
        namespace?: string;
    }): WebStorage;
    private static addStorageEventListener;
    get<T>(key: string): T | undefined;
    snapshot<T extends JsonValue>(key: string): StorageValueSnapshot<T>;
    forBucket(name: string): WebStorage;
    set<T>(key: string, data: T): Promise<void>;
    remove(key: string): Promise<void>;
    observe$<T extends JsonValue>(key: string): Observable<StorageValueSnapshot<T>>;
    private handleStorageChange;
    private getKeyName;
    private notifyChanges;
    private subscribers;
    private readonly observable;
}
