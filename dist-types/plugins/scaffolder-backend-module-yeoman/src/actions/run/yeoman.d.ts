/**
 * Creates a `run:yeoman` Scaffolder action.
 *
 * @remarks
 *
 * See {@link https://yeoman.io/} and {@link https://backstage.io/docs/features/software-templates/writing-custom-actions}.
 *
 * @public
 */
export declare function createRunYeomanAction(): import("@backstage/plugin-scaffolder-node").TemplateAction<{
    namespace: string;
    args?: string[] | undefined;
    options?: Record<string, any> | undefined;
}, {
    [x: string]: any;
}, "v2">;
