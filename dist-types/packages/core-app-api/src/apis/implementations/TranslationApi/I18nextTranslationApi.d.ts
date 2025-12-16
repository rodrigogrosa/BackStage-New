import { AppLanguageApi, TranslationApi, TranslationFunction, TranslationMessages, TranslationRef, TranslationResource, TranslationSnapshot } from '@backstage/core-plugin-api/alpha';
import { TFunction, type i18n as I18n } from 'i18next';
import { Observable } from '@backstage/types';
/** @alpha */
export interface I18nextTranslationApiOptions {
    languageApi: AppLanguageApi;
    resources?: Array<TranslationMessages | TranslationResource>;
}
/**
 * A helper for implementing JSX interpolation
 */
export declare class JsxInterpolator {
    #private;
    static fromI18n(i18n: I18n): JsxInterpolator;
    private constructor();
    wrapT<TMessages extends {
        [key in string]: string;
    }>(originalT: TFunction): TranslationFunction<TMessages>;
}
/** @alpha */
export declare class I18nextTranslationApi implements TranslationApi {
    #private;
    static create(options: I18nextTranslationApiOptions): I18nextTranslationApi;
    private constructor();
    getTranslation<TMessages extends {
        [key in string]: string;
    }>(translationRef: TranslationRef<string, TMessages>): TranslationSnapshot<TMessages>;
    translation$<TMessages extends {
        [key in string]: string;
    }>(translationRef: TranslationRef<string, TMessages>): Observable<TranslationSnapshot<TMessages>>;
}
