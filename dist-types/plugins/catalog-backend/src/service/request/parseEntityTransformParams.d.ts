import { Entity } from '@backstage/catalog-model';
export declare function parseEntityTransformParams(params: Record<string, unknown>, extra?: string[]): ((entity: Entity) => Entity) | undefined;
