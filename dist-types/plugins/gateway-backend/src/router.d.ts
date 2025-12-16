import { DiscoveryService, RootInstanceMetadataService, LoggerService } from '@backstage/backend-plugin-api';
import { Request, Response, NextFunction } from 'express';
export declare function createRouter({ discovery, instanceMeta, logger, }: {
    discovery: DiscoveryService;
    instanceMeta: RootInstanceMetadataService;
    logger: LoggerService;
}): Promise<(req: Request<{
    pluginId: string;
}>, res: Response, next: NextFunction) => void>;
