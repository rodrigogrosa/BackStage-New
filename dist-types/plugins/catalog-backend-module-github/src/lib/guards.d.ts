import { Entity, GroupEntity, UserEntity } from '@backstage/catalog-model';
export declare function areGroupEntities(entities: Entity[]): entities is GroupEntity[];
export declare function areUserEntities(entities: Entity[]): entities is UserEntity[];
