import { WebDirectoryAccess } from '../../../lib/filesystem';
export declare function useTemplateDirectory(): {
    directory?: WebDirectoryAccess;
    loading: boolean;
    error?: Error;
    openDirectory: () => Promise<void>;
    createDirectory: () => Promise<void>;
    closeDirectory: () => Promise<void>;
};
