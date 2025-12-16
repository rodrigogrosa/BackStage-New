import { BackendFeature, ServiceFactory } from '@backstage/backend-plugin-api';
import { Backend, BackendStartupResult } from './types';
export declare class BackstageBackend implements Backend {
    #private;
    constructor(defaultServiceFactories: ServiceFactory[]);
    add(feature: BackendFeature | Promise<{
        default: BackendFeature;
    }>): void;
    start(): Promise<{
        result: BackendStartupResult;
    }>;
    stop(): Promise<void>;
}
