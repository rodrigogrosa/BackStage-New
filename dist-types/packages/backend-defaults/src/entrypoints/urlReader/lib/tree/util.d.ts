import { Readable } from 'stream';
export declare function stripFirstDirectoryFromPath(path: string): string;
export declare const streamToBuffer: (stream: Readable) => Promise<Buffer>;
