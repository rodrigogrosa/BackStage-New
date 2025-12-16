import { TemplateDirectoryAccess } from './types';
import { IterableDirectoryHandle } from './WebFileSystemAccess';
export declare class WebFileSystemStore {
    private static readonly key;
    static getDirectory(): Promise<IterableDirectoryHandle | undefined>;
    static setDirectory(directory: TemplateDirectoryAccess | undefined): Promise<void>;
}
