import { Config } from '@backstage/config';
/**
 * Creates the `sentry:project:create` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://backstage.io/docs/features/software-templates/writing-custom-actions}.
 *
 * @param options - Configuration of the Sentry API.
 * @public
 */
export declare function createSentryCreateProjectAction(options: {
    config: Config;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    organizationSlug: string;
    teamSlug: string;
    name: string;
    slug?: string | undefined;
    platform?: string | undefined;
    authToken?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
