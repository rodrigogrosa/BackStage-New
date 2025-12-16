import { Config } from '@backstage/config';
import { GitlabProviderConfig } from '../lib';
/**
 * Extracts the gitlab config from a config object array
 *
 * @public
 *
 * @param config - The config object to extract from
 */
export declare function readGitlabConfigs(config: Config): GitlabProviderConfig[];
