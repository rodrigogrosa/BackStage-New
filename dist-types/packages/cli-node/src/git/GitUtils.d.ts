/**
 * Run a git command, trimming the output splitting it into lines.
 */
export declare function runGit(...args: string[]): Promise<string[]>;
/**
 * Utilities for working with git.
 *
 * @public
 */
export declare class GitUtils {
    /**
     * Returns a sorted list of all files that have changed since the merge base
     * of the provided `ref` and HEAD, as well as all files that are not tracked by git.
     */
    static listChangedFiles(ref: string): Promise<string[]>;
    /**
     * Returns the contents of a file at a specific ref.
     */
    static readFileAtRef(path: string, ref: string): Promise<string>;
}
