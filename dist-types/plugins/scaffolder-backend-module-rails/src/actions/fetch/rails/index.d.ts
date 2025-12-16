import { ScmIntegrations } from '@backstage/integration';
import { UrlReaderService } from '@backstage/backend-plugin-api';
import { ContainerRunner } from './ContainerRunner';
export { type ContainerRunner };
/**
 * Creates the `fetch:rails` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://guides.rubyonrails.org/rails_application_templates.html} and {@link https://backstage.io/docs/features/software-templates/writing-custom-actions}.
 *
 * @param options - Configuration of the templater.
 * @public
 */
export declare function createFetchRailsAction(options: {
    reader: UrlReaderService;
    integrations: ScmIntegrations;
    containerRunner?: ContainerRunner;
    /** A list of image names that are allowed to be passed as imageName input */
    allowedImageNames?: string[];
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    url: string;
    values: {
        railsArguments?: {
            api?: boolean | undefined;
            template?: string | undefined;
            database?: "sqlite3" | "mysql" | "postgresql" | "oracle" | "sqlserver" | "jdbcmysql" | "jdbcsqlite3" | "jdbcpostgresql" | "jdbc" | undefined;
            force?: boolean | undefined;
            minimal?: boolean | undefined;
            railsVersion?: "edge" | "master" | "dev" | "fromImage" | undefined;
            skipActionCable?: boolean | undefined;
            skipActionMailbox?: boolean | undefined;
            skipActionMailer?: boolean | undefined;
            skipActionText?: boolean | undefined;
            skipActiveStorage?: boolean | undefined;
            skipBundle?: boolean | undefined;
            skipTest?: boolean | undefined;
            skipWebpackInstall?: boolean | undefined;
            skipActiveRecord?: boolean | undefined;
            webpacker?: "react" | "angular" | "vue" | "elm" | "stimulus" | undefined;
        } | undefined;
    };
    targetPath?: string | undefined;
    imageName?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
