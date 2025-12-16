import { Config } from '@backstage/config';
import { AzureDevOpsConfig, AzureBlobStorageConfig } from './types';
export declare function readAzureDevOpsConfigs(config: Config): AzureDevOpsConfig[];
export declare function readAzureBlobStorageConfigs(config: Config): AzureBlobStorageConfig[];
