/**
 * Removes duplicate import and export statements from TypeScript/JavaScript files.
 * Preserves different import syntaxes, multi-line imports, and code structure.
 *
 * @param filePath - Absolute path to the file to deduplicate
 */
export declare function deduplicateImports(filePath: string): void;
