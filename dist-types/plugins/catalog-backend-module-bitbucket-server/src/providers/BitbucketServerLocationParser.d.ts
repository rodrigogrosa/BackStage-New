import { Entity } from '@backstage/catalog-model';
import { LoggerService } from '@backstage/backend-plugin-api';
import { LocationSpec } from '@backstage/plugin-catalog-common';
import { BitbucketServerClient } from '../lib';
/**
 * A custom callback that reacts to finding a location by yielding entities.
 * Can be used for custom location/repository parsing logic.
 *
 * @public
 */
export type BitbucketServerLocationParser = (options: {
    client: BitbucketServerClient;
    location: LocationSpec;
    logger: LoggerService;
}) => AsyncIterable<Entity>;
export declare const defaultBitbucketServerLocationParser: (options: {
    location: LocationSpec;
}) => AsyncGenerator<import("@backstage/catalog-model").LocationEntity, void, unknown>;
