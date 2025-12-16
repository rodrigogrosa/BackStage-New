import { LoggerService } from '@backstage/backend-plugin-api';
import { AppConfig } from '@backstage/config';
export interface InjectOptions {
    appConfigs: AppConfig[];
    /** Directory of the public web content */
    rootDir: string;
    /** Directory of the static JS files to search for file to inject */
    staticDir: string;
    logger: LoggerService;
}
