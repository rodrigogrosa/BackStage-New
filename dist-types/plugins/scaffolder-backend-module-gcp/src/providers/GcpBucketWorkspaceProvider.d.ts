import { Config } from '@backstage/config';
import { WorkspaceProvider } from '@backstage/plugin-scaffolder-node/alpha';
import { LoggerService } from '@backstage/backend-plugin-api';
export declare class GcpBucketWorkspaceProvider implements WorkspaceProvider {
    private readonly storage;
    private readonly logger;
    private readonly config?;
    static create(logger: LoggerService, config?: Config): GcpBucketWorkspaceProvider;
    private constructor();
    cleanWorkspace(options: {
        taskId: string;
    }): Promise<void>;
    serializeWorkspace(options: {
        path: string;
        taskId: string;
    }): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
    private getGcpBucketName;
}
