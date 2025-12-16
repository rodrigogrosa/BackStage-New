import { EntityOrder } from '../../catalog/types';
export declare function parseEntityOrderFieldParams(params: Record<string, unknown>): EntityOrder[] | undefined;
export declare function isOrder(order: string): order is 'asc' | 'desc';
