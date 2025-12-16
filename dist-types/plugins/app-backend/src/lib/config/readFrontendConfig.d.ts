import { AppConfig, Config } from '@backstage/config';
import { ConfigSchema } from '@backstage/config-loader';
/**
 * Read config from environment and process the backend config using the
 * schema that is embedded in the frontend build.
 */
export declare function readFrontendConfig(options: {
    env: {
        [name: string]: string | undefined;
    };
    appDistDir: string;
    config: Config;
    schema?: ConfigSchema;
}): Promise<AppConfig[]>;
