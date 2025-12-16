import { openshiftAuthApiRef } from '@backstage/core-plugin-api';
import { OAuthApiCreateOptions } from '../types';
/**
 * Implements the OAuth flow to OpenShift
 *
 * @public
 */
export default class OpenShiftAuth {
    static create(options: OAuthApiCreateOptions): typeof openshiftAuthApiRef.T;
}
