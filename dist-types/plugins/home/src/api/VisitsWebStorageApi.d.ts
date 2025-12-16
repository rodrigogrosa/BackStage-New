import { ErrorApi, IdentityApi } from '@backstage/core-plugin-api';
import { VisitsStorageApi } from './VisitsStorageApi';
/** @public */
export type VisitsWebStorageApiOptions = {
    limit?: number;
    identityApi: IdentityApi;
    errorApi: ErrorApi;
};
/**
 * @public
 * This is a reference implementation of VisitsApi using WebStorage.
 */
export declare class VisitsWebStorageApi {
    static create(options: VisitsWebStorageApiOptions): VisitsStorageApi;
}
