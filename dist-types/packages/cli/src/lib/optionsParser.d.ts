import { Command } from 'commander';
export declare function createScriptOptionsParser(anyCmd: Command, commandPath: string[]): (scriptStr?: string) => Record<string, any> | undefined;
