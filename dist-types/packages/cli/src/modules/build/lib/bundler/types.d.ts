import { AppConfig, Config } from '@backstage/config';
import { BundlingPathsOptions } from './paths';
import { ConfigSchema } from '@backstage/config-loader';
export type ModuleFederationOptions = {
    name: string;
    mode: 'host' | 'remote';
    exposes?: {
        /**
         * Modules that should be exposed by this container.
         */
        [k: string]: string;
    };
};
export type BundlingOptions = {
    checksEnabled: boolean;
    isDev: boolean;
    frontendConfig: Config;
    getFrontendAppConfigs(): AppConfig[];
    parallelism?: number;
    additionalEntryPoints?: string[];
    publicSubPath?: string;
    appMode?: string;
    linkedWorkspace?: string;
    moduleFederation?: ModuleFederationOptions;
    webpack?: typeof import('webpack');
};
export type ServeOptions = BundlingPathsOptions & {
    targetDir?: string;
    checksEnabled: boolean;
    configPaths: string[];
    verifyVersions?: boolean;
    skipOpenBrowser?: boolean;
    moduleFederation?: ModuleFederationOptions;
    linkedWorkspace?: string;
};
export type BuildOptions = BundlingPathsOptions & {
    targetDir?: string;
    statsJsonEnabled: boolean;
    parallelism?: number;
    schema?: ConfigSchema;
    frontendConfig: Config;
    frontendAppConfigs: AppConfig[];
    fullConfig: Config;
    moduleFederation?: ModuleFederationOptions;
    webpack?: typeof import('webpack');
};
export type BackendBundlingOptions = {
    checksEnabled: boolean;
    isDev: boolean;
    parallelism?: number;
    inspectEnabled: boolean;
    inspectBrkEnabled: boolean;
    require?: string;
    webpack?: typeof import('webpack');
};
