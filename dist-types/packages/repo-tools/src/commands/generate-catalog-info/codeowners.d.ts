import { CodeOwnersEntry } from 'codeowners-utils';
export declare function loadCodeowners(): Promise<CodeOwnersEntry[]>;
export declare function getPossibleCodeowners(codeowners: CodeOwnersEntry[], relPath: string): string[];
export declare function getOwnerFromCodeowners(codeowners: CodeOwnersEntry[], absPath: string): string;
