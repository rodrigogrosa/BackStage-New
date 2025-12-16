import { RuleSetRule, RspackPluginInstance, WebpackPluginInstance } from '@rspack/core';
type Transforms = {
    loaders: RuleSetRule[];
    plugins: Array<RspackPluginInstance | WebpackPluginInstance>;
};
type TransformOptions = {
    isDev: boolean;
    isBackend?: boolean;
    webpack?: typeof import('webpack').webpack;
};
export declare const transforms: (options: TransformOptions) => Transforms;
export {};
