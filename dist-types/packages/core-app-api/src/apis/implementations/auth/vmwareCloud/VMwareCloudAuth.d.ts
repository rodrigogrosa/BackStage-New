import { vmwareCloudAuthApiRef } from '@backstage/core-plugin-api';
import { OAuthApiCreateOptions } from '../types';
/**
 * Implements the OAuth flow for VMware Cloud Services
 *
 * @public
 */
export default class VMwareCloudAuth {
    static create(options: OAuthApiCreateOptions): typeof vmwareCloudAuthApiRef.T;
}
