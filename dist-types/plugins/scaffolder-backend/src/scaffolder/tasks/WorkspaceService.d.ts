import { Config } from '@backstage/config';
import { CurrentClaimedTask } from './StorageTaskBroker';
import { WorkspaceProvider } from '@backstage/plugin-scaffolder-node/alpha';
import { TaskStore } from './types';
export interface WorkspaceService {
    serializeWorkspace(options: {
        path: string;
    }): Promise<void>;
    cleanWorkspace(): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
}
export declare class DefaultWorkspaceService implements WorkspaceService {
    static create(task: CurrentClaimedTask, storage: TaskStore, additionalWorkspaceProviders?: Record<string, WorkspaceProvider>, config?: Config): DefaultWorkspaceService;
    private readonly task;
    private readonly workspaceProvider;
    private readonly config?;
    private constructor();
    serializeWorkspace(options: {
        path: string;
    }): Promise<void>;
    cleanWorkspace(): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
    private isWorkspaceSerializationEnabled;
}
