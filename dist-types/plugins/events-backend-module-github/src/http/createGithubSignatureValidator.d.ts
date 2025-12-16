import { Config } from '@backstage/config';
import { RequestValidator } from '@backstage/plugin-events-node';
import { OctokitProviderService } from '../util/octokitProviderService';
/**
 * Validates that the request received is the expected GitHub request
 * using the signature received with the `x-hub-signature-256` header
 * which is based on a secret token configured at GitHub and here.
 *
 * See https://docs.github.com/en/developers/webhooks-and-events/webhooks/securing-your-webhooks
 * for more details.
 *
 * @param config - root config
 * @public
 */
export declare function createGithubSignatureValidator(config: Config, octokitProvider: OctokitProviderService): RequestValidator | undefined;
