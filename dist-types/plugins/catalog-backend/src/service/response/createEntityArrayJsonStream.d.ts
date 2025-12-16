import { EntitiesResponseItems } from '../../catalog/types';
import { Response } from 'express';
export interface EntityArrayJsonStream {
    send(entities: EntitiesResponseItems): Promise<'ok' | 'closed'>;
    complete(): void;
    close(): void;
}
export declare function createEntityArrayJsonStream(res: Response): EntityArrayJsonStream;
