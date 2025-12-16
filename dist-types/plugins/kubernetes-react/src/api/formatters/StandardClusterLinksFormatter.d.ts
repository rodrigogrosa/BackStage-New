import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
/** @public */
export declare class StandardClusterLinksFormatter implements ClusterLinksFormatter {
    formatClusterLink(options: ClusterLinksFormatterOptions): Promise<URL>;
}
