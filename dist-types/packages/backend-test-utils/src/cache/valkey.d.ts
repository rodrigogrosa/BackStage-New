import { Instance } from './types';
export declare function connectToExternalValkey(connection: string): Promise<Instance>;
export declare function startValkeyContainer(image: string): Promise<Instance>;
