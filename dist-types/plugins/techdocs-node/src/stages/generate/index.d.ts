export { TechdocsGenerator } from './techdocs';
export { Generators } from './generators';
export { getMkdocsYml } from './helpers';
export type { GeneratorBase, GeneratorOptions, GeneratorBuilder, GeneratorRunOptions, SupportedGeneratorKey, TechDocsContainerRunner, } from './types';
/**
 * @public
 * @deprecated
 * Deprecated in favor of getMkdocsYml (lowercase 'd')
 */
export declare const getMkDocsYml: (inputDir: string, options?: {
    name?: string;
    mkdocsConfigFileName?: string;
}) => Promise<{
    path: string;
    content: string;
    configIsTemporary: boolean;
}>;
