import { RequestHandler } from 'express';
import { Store } from 'express-rate-limit';
import { Config } from '@backstage/config';
export declare const rateLimitMiddleware: (options: {
    store?: Store;
    config?: Config;
}) => RequestHandler;
