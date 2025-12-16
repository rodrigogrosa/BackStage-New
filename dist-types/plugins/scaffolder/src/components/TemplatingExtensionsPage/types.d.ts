import { TranslationFunction, TranslationRef } from '@backstage/core-plugin-api/alpha';
import { ClassNameMap } from '@material-ui/core/styles/withStyles';
export type StyleClasses = ClassNameMap<'code' | 'codeRequired' | 'argRequired' | 'link'>;
export type TranslationMessages<R> = R extends TranslationRef<any, infer M> ? TranslationFunction<M> : never;
