import type { Config } from '@backstage/config';
import { SignInResolver } from '@backstage/plugin-auth-node';
/**
 * Provide a default implementation of the user to resolve to. By default, this
 *  is `user:development/guest`. We will attempt to get that user if they're in the
 *  catalog. If that user doesn't exist in the catalog, we will still create a
 *  token for them so they can keep viewing.
 */
export declare const signInAsGuestUser: (config: Config) => SignInResolver<{}>;
