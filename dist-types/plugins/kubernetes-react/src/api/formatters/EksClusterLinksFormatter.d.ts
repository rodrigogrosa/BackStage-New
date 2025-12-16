import { ClusterLinksFormatter, ClusterLinksFormatterOptions } from '../../types';
/** @public */
export declare class EksClusterLinksFormatter implements ClusterLinksFormatter {
    formatClusterLink(_options: ClusterLinksFormatterOptions): Promise<URL>;
}
