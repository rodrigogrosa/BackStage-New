import { FederationRuntimePlugin } from '@module-federation/enhanced/runtime';
import { FrontendFeatureLoader } from '@backstage/frontend-plugin-api';
import { ShareStrategy, UserOptions } from '@module-federation/runtime/types';
/**
 *
 * @public
 */
export type DynamicFrontendFeaturesLoaderOptions = {
    /**
     * Additional module federation arguments for the Module Federation runtime initialization.
     */
    moduleFederation: {
        shared?: UserOptions['shared'];
        shareStrategy?: ShareStrategy;
        plugins?: Array<FederationRuntimePlugin>;
    };
};
/**
 * A function providing a loader of frontend features exposed as module federation remotes
 * from the backend dynamic features service.
 *
 * @public
 */
export declare function dynamicFrontendFeaturesLoader(options?: DynamicFrontendFeaturesLoaderOptions): FrontendFeatureLoader;
