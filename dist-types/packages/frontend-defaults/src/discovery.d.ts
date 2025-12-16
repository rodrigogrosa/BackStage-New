import { Config } from '@backstage/config';
import { FrontendFeature, FrontendFeatureLoader } from '@backstage/frontend-plugin-api';
/**
 * @public
 */
export declare function discoverAvailableFeatures(config: Config): {
    features: (FrontendFeature | FrontendFeatureLoader)[];
};
