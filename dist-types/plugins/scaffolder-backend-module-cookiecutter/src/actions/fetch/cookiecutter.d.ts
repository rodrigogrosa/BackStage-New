import { UrlReaderService } from '@backstage/backend-plugin-api';
import { JsonObject } from '@backstage/types';
import { ScmIntegrations } from '@backstage/integration';
import { Writable } from 'stream';
import { ContainerRunner } from './ContainerRunner';
export declare class CookiecutterRunner {
    private readonly containerRunner?;
    constructor({ containerRunner }: {
        containerRunner?: ContainerRunner;
    });
    private fetchTemplateCookieCutter;
    run({ workspacePath, values, logStream, imageName, templateDir, templateContentsDir, }: {
        workspacePath: string;
        values: JsonObject;
        logStream: Writable;
        imageName?: string;
        templateDir: string;
        templateContentsDir: string;
    }): Promise<void>;
}
/**
 * Creates a `fetch:cookiecutter` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://cookiecutter.readthedocs.io/} and {@link https://backstage.io/docs/features/software-templates/writing-custom-actions}.
 * @param options - Templating configuration.
 * @public
 */
export declare function createFetchCookiecutterAction(options: {
    reader: UrlReaderService;
    integrations: ScmIntegrations;
    containerRunner?: ContainerRunner;
}): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    url: string;
    values: import("zod").objectOutputType<{}, import("zod").ZodTypeAny, "passthrough">;
    targetPath?: string | undefined;
    copyWithoutRender?: string[] | undefined;
    extensions?: string[] | undefined;
    imageName?: string | undefined;
}, {
    [x: string]: any;
}, "v2">;
