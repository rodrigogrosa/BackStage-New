import { TranslationMessages } from './TranslationMessages';
import { TranslationRef } from './TranslationRef';
/** @public */
export interface TranslationResource<TId extends string = string> {
    $$type: '@backstage/TranslationResource';
    id: TId;
}
/** @public */
export interface TranslationResourceOptions<TId extends string, TMessages extends {
    [key in string]: string;
}, TTranslations extends {
    [language in string]: () => Promise<{
        default: TranslationMessages<TId> | {
            [key in keyof TMessages]: string | null;
        };
    }>;
}> {
    ref: TranslationRef<TId, TMessages>;
    translations: TTranslations;
}
/** @public */
export declare function createTranslationResource<TId extends string, TMessages extends {
    [key in string]: string;
}, TTranslations extends {
    [language in string]: () => Promise<{
        default: TranslationMessages<TId> | {
            [key in keyof TMessages]: string | null;
        };
    }>;
}>(options: TranslationResourceOptions<TId, TMessages, TTranslations>): TranslationResource<TId>;
