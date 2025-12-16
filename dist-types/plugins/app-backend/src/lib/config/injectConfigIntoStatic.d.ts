import { InjectOptions } from './types';
/**
 * Injects configs into the app bundle, replacing any existing injected config.
 */
export declare function injectConfigIntoStatic(options: InjectOptions): Promise<string | undefined>;
