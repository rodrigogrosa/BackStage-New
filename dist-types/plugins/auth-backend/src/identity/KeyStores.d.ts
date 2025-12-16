import { LoggerService } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { AuthDatabase } from '../database/AuthDatabase';
import { KeyStore } from './types';
type Options = {
    logger: LoggerService;
    database: AuthDatabase;
};
export declare class KeyStores {
    /**
     * Looks at the `auth.keyStore` section in the application configuration
     * and returns a KeyStore store. Defaults to `database`
     *
     * @returns a KeyStore store
     */
    static fromConfig(config: Config, options: Options): Promise<KeyStore>;
}
export {};
