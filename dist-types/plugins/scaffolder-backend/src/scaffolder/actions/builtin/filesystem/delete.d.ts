/**
 * Creates new action that enables deletion of files and directories in the workspace.
 * @public
 */
export declare const createFilesystemDeleteAction: () => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    files: string[];
}, {
    [x: string]: any;
}, "v2">;
