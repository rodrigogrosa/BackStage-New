import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
import { ProfileInfoApi } from '@backstage/core-plugin-api';
/** @public */
export declare class GkeClusterLinksFormatter implements ClusterLinksFormatter {
    private readonly googleAuthApi;
    constructor(googleAuthApi: ProfileInfoApi | undefined);
    formatClusterLink(options: ClusterLinksFormatterOptions): Promise<URL>;
}
