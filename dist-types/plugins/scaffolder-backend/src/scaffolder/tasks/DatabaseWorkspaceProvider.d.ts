import { TaskStore } from './types';
import { WorkspaceProvider } from '@backstage/plugin-scaffolder-node/alpha';
export declare class DatabaseWorkspaceProvider implements WorkspaceProvider {
    private readonly storage;
    static create(storage: TaskStore): DatabaseWorkspaceProvider;
    private constructor();
    serializeWorkspace(options: {
        path: string;
        taskId: string;
    }): Promise<void>;
    rehydrateWorkspace(options: {
        taskId: string;
        targetPath: string;
    }): Promise<void>;
    cleanWorkspace(options: {
        taskId: string;
    }): Promise<void>;
}
