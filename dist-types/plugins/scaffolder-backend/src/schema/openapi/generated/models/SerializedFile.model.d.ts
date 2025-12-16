/**
 * @public
 */
export interface SerializedFile {
    path: string;
    content: string;
    executable?: boolean;
    symlink?: boolean;
}
