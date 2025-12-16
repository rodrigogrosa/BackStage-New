import { Response } from 'express';
import { EntitiesResponseItems } from '../../catalog/types';
import { JsonValue } from '@backstage/types';
export declare function writeSingleEntityResponse(res: Response, response: EntitiesResponseItems, notFoundMessage: string): void;
export declare function writeEntitiesResponse(options: {
    res: Response;
    items: EntitiesResponseItems;
    responseWrapper?: (entities: JsonValue) => JsonValue;
    alwaysUseObjectMode?: boolean;
}): Promise<void>;
