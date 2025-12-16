import { BundlingOptions, ModuleFederationOptions } from './types';
import { Configuration } from '@rspack/core';
import { BundlingPaths } from './paths';
import { Config } from '@backstage/config';
export declare function resolveBaseUrl(config: Config, moduleFederation?: ModuleFederationOptions): URL;
export declare function resolveEndpoint(config: Config, moduleFederation?: ModuleFederationOptions): {
    host: string;
    port: number;
};
export declare function createConfig(paths: BundlingPaths, options: BundlingOptions): Promise<Configuration>;
