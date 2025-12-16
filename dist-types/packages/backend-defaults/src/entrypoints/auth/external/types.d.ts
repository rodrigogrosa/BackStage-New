import { BackstagePrincipalAccessRestrictions } from '@backstage/backend-plugin-api';
import type { Config } from '@backstage/config';
export type AccessRestrictionsMap = Map<string, // plugin ID
BackstagePrincipalAccessRestrictions>;
/**
 * @public
 * This interface is used to handle external tokens.
 * It is used by the auth service to verify tokens and extract the subject.
 */
export interface ExternalTokenHandler<TContext> {
    type: string;
    initialize(ctx: {
        options: Config;
    }): TContext;
    verifyToken(token: string, ctx: TContext): Promise<{
        subject: string;
    } | undefined>;
}
