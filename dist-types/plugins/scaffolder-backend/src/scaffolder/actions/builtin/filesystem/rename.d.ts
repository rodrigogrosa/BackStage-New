/**
 * Creates a new action that allows renames of files and directories in the workspace.
 * @public
 */
export declare const createFilesystemRenameAction: () => import("@backstage/plugin-scaffolder-node").TemplateAction<{
    files: {
        from: string;
        to: string;
        overwrite?: boolean | undefined;
    }[];
}, {
    [x: string]: any;
}, "v2">;
