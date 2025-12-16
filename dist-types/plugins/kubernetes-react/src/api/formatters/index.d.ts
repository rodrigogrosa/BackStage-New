import { AksClusterLinksFormatter } from './AksClusterLinksFormatter';
import { ClusterLinksFormatter } from '../../types';
import { EksClusterLinksFormatter } from './EksClusterLinksFormatter';
import { GkeClusterLinksFormatter } from './GkeClusterLinksFormatter';
import { StandardClusterLinksFormatter } from './StandardClusterLinksFormatter';
import { OpenshiftClusterLinksFormatter } from './OpenshiftClusterLinksFormatter';
import { RancherClusterLinksFormatter } from './RancherClusterLinksFormatter';
import { HeadlampClusterLinksFormatter } from './HeadlampClusterLinksFormatter';
import { ProfileInfoApi } from '@backstage/core-plugin-api';
export { StandardClusterLinksFormatter, AksClusterLinksFormatter, EksClusterLinksFormatter, GkeClusterLinksFormatter, OpenshiftClusterLinksFormatter, RancherClusterLinksFormatter, HeadlampClusterLinksFormatter, };
/** @public */
export declare const DEFAULT_FORMATTER_NAME = "standard";
/** @public */
export declare function getDefaultFormatters(deps: {
    googleAuthApi: ProfileInfoApi;
}): Record<string, ClusterLinksFormatter>;
