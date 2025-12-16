import { Config } from '@backstage/config';
import { RequestValidator } from '@backstage/plugin-events-node';
/**
 * Validates a configured secret token against the token received with the `x-gitlab-token` header.
 *
 * See https://docs.gitlab.com/ee/user/project/integrations/webhooks.html#validate-payloads-by-using-a-secret-token
 * for more details.
 *
 * @param config - root config
 * @public
 */
export declare function createGitlabTokenValidator(config: Config): RequestValidator | undefined;
