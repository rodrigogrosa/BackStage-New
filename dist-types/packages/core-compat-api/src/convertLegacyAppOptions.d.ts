import { FrontendModule } from '@backstage/frontend-plugin-api';
import { AnyApiFactory, AppComponents, AppTheme, BackstagePlugin, FeatureFlag, IconComponent } from '@backstage/core-plugin-api';
/**
 * @public
 */
export declare function convertLegacyAppOptions(options?: {
    apis?: Iterable<AnyApiFactory>;
    icons?: {
        [key in string]: IconComponent;
    };
    plugins?: Array<BackstagePlugin>;
    components?: Partial<AppComponents>;
    themes?: AppTheme[];
    featureFlags?: (FeatureFlag & Omit<FeatureFlag, 'pluginId'>)[];
}): FrontendModule;
