import { Config } from '@backstage/config';
/**
 * Creates the `sentry:fetch:dsn` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://backstage.io/docs/features/software-templates/writing-custom-actions}.
 *
 * @param options - Configuration of the Sentry API.
 * @public
 */
export declare function createSentryFetchDSNAction(options: {
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    organizationSlug: string;
    projectSlug: string;
    authToken?: string | undefined;
}, {
    dsn?: string | undefined;
}, "v2">;
