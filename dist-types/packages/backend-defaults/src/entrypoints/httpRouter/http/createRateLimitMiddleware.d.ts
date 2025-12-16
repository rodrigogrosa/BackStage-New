import { NextFunction, Request, Response } from 'express';
import { Config } from '@backstage/config';
export declare const createRateLimitMiddleware: (options: {
    pluginId: string;
    config: Config;
}) => (_req: Request, _res: Response, next: NextFunction) => void;
