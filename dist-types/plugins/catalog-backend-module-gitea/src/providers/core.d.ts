import { GiteaIntegrationConfig } from '@backstage/integration';
/**
 * Return the url to query available repos using the Gitea API.
 *
 * @param config - A Gitea provider config.
 * @public
 */
export declare function getGiteaApiUrl(config: GiteaIntegrationConfig): string;
