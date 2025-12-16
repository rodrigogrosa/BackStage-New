import { ServiceFactory } from '@backstage/backend-plugin-api';
import { Entity } from '@backstage/catalog-model';
import { ServiceMock } from '@backstage/backend-test-utils';
import { CatalogServiceMock } from './types';
/**
 * Creates a fake catalog client that handles entities in memory storage. Note
 * that this client may be severely limited in functionality, and advanced
 * functions may not be available at all.
 *
 * @public
 */
export declare function catalogServiceMock(options?: {
    entities?: Entity[];
}): CatalogServiceMock;
/**
 * A collection of mock functionality for the catalog service.
 *
 * @public
 */
export declare namespace catalogServiceMock {
    /**
     * Creates a fake catalog client that handles entities in memory storage. Note
     * that this client may be severely limited in functionality, and advanced
     * functions may not be available at all.
     */
    const factory: (options?: {
        entities?: Entity[];
    }) => ServiceFactory<CatalogServiceMock, "plugin", "singleton">;
    /**
     * Creates a catalog client whose methods are mock functions, possibly with
     * some of them overloaded by the caller.
     */
    const mock: (partialImpl?: Partial<CatalogServiceMock> | undefined) => ServiceMock<CatalogServiceMock>;
}
