import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
/** @public */
export declare class AksClusterLinksFormatter implements ClusterLinksFormatter {
    formatClusterLink(options: ClusterLinksFormatterOptions): Promise<URL>;
}
