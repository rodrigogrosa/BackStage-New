import { QueryEntitiesRequest } from '../../catalog/types';
import { GetEntitiesByQuery } from '../../schema/openapi';
export declare function parseQueryEntitiesParams(params: GetEntitiesByQuery['query']): Omit<QueryEntitiesRequest, 'credentials' | 'limit'>;
