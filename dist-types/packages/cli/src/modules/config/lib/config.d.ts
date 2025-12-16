import { AppConfig, ConfigReader } from '@backstage/config';
type Options = {
    args: string[];
    targetDir?: string;
    fromPackage?: string;
    mockEnv?: boolean;
    withFilteredKeys?: boolean;
    withDeprecatedKeys?: boolean;
    fullVisibility?: boolean;
    strict?: boolean;
    watch?: (newFrontendAppConfigs: AppConfig[]) => void;
};
export declare function loadCliConfig(options: Options): Promise<{
    schema: import("@backstage/config-loader").ConfigSchema;
    appConfigs: AppConfig[];
    frontendConfig: ConfigReader;
    frontendAppConfigs: AppConfig[];
    fullConfig: ConfigReader;
}>;
export {};
