import { LoggerService } from '@backstage/backend-plugin-api';
export declare function getGeneratedCertificate(hostname: string, logger: LoggerService): Promise<{
    key: string;
    cert: string;
} | {
    key: NonSharedBuffer;
    cert: NonSharedBuffer;
}>;
