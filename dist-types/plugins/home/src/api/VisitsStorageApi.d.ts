import { IdentityApi, StorageApi } from '@backstage/core-plugin-api';
import { Visit, VisitsApi, VisitsApiQueryParams, VisitsApiSaveParams } from './VisitsApi';
/**
 * @public
 * Type definition for visit data before it's saved (without auto-generated fields)
 */
export type VisitInput = {
    name: string;
    pathname: string;
    entityRef?: string;
};
/** @public */
export type VisitsStorageApiOptions = {
    limit?: number;
    storageApi: StorageApi;
    identityApi: IdentityApi;
    transformPathname?: (pathname: string) => string;
    canSave?: (visit: VisitInput) => boolean | Promise<boolean>;
    enrichVisit?: (visit: VisitInput) => Promise<Record<string, any>> | Record<string, any>;
};
/**
 * @public
 * This is an implementation of VisitsApi that relies on a StorageApi.
 * Beware that filtering and ordering are done in memory therefore it is
 * prudent to keep limit to a reasonable size.
 */
export declare class VisitsStorageApi implements VisitsApi {
    private readonly limit;
    private readonly storageApi;
    private readonly storageKeyPrefix;
    private readonly identityApi;
    private readonly transformPathnameImpl?;
    private readonly canSaveImpl?;
    private readonly enrichVisitImpl?;
    static create(options: VisitsStorageApiOptions): VisitsStorageApi;
    private constructor();
    /**
     * Returns a list of visits through the visitsApi
     */
    list(queryParams?: VisitsApiQueryParams): Promise<Visit[]>;
    /**
     * Transform the pathname before it is considered for any other processing.
     * @param pathname - the original pathname
     * @returns the transformed pathname
     */
    transformPathname(pathname: string): string;
    /**
     * Determine whether a visit should be saved.
     * @param visit - page visit data
     */
    canSave(visit: VisitInput): Promise<boolean>;
    /**
     * Add additional data to the visit before saving.
     * @param visit - page visit data
     */
    enrichVisit(visit: VisitInput): Promise<Record<string, any>>;
    /**
     * Saves a visit through the visitsApi
     */
    save(saveParams: VisitsApiSaveParams): Promise<Visit>;
    private persistAll;
    private retrieveAll;
    private getStorageKey;
    private compare;
}
