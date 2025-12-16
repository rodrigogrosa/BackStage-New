import { Instance } from './types';
export declare function connectToExternalRedis(connection: string): Promise<Instance>;
export declare function startRedisContainer(image: string): Promise<Instance>;
