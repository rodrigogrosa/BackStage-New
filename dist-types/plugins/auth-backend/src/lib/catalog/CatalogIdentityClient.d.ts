import { AuthService, LoggerService } from '@backstage/backend-plugin-api';
import { CatalogService } from '@backstage/plugin-catalog-node';
import { UserEntity } from '@backstage/catalog-model';
/**
 * A catalog client tailored for reading out identity data from the catalog.
 */
export declare class CatalogIdentityClient {
    private readonly catalog;
    private readonly auth;
    constructor(options: {
        catalog: CatalogService;
        auth: AuthService;
    });
    /**
     * Looks up a single user using a query.
     *
     * Throws a NotFoundError or ConflictError if 0 or multiple users are found.
     */
    findUser(query: {
        annotations: Record<string, string>;
    }): Promise<UserEntity>;
    /**
     * Resolve additional entity claims from the catalog, using the passed-in entity names. Designed
     * to be used within a `signInResolver` where additional entity claims might be provided, but
     * group membership and transient group membership lean on imported catalog relations.
     *
     * Returns a superset of the entity names that can be passed directly to `issueToken` as `ent`.
     */
    resolveCatalogMembership(query: {
        entityRefs: string[];
        logger?: LoggerService;
    }): Promise<string[]>;
}
