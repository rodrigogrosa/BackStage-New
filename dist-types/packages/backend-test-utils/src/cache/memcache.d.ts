import { Instance } from './types';
export declare function connectToExternalMemcache(connection: string): Promise<Instance>;
export declare function startMemcachedContainer(image: string): Promise<Instance>;
