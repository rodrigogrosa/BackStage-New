import { GroupEntity, UserEntity } from '@backstage/catalog-model';
import { GroupNameTransformerOptions, GroupTransformerOptions, UserTransformerOptions } from './types';
export declare function defaultGroupNameTransformer(options: GroupNameTransformerOptions): string;
export declare function defaultGroupEntitiesTransformer(options: GroupTransformerOptions): GroupEntity[];
/**
 * The default implementation of the transformation from a graph user entry to
 * a User entity.
 *
 * @public
 */
export declare function defaultUserTransformer(options: UserTransformerOptions): UserEntity;
