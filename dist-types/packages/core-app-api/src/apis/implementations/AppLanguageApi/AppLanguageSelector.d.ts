import { AppLanguageApi } from '@backstage/core-plugin-api/alpha';
import { Observable } from '@backstage/types';
export declare const DEFAULT_LANGUAGE = "en";
/** @alpha */
export interface AppLanguageSelectorOptions {
    defaultLanguage?: string;
    availableLanguages?: string[];
}
/**
 * Exposes the available languages in the app and allows for switching of the active language.
 *
 * @alpha
 */
export declare class AppLanguageSelector implements AppLanguageApi {
    #private;
    static create(options?: AppLanguageSelectorOptions): AppLanguageSelector;
    static createWithStorage(options?: AppLanguageSelectorOptions): AppLanguageSelector;
    private constructor();
    getAvailableLanguages(): {
        languages: string[];
    };
    setLanguage(language?: string | undefined): void;
    getLanguage(): {
        language: string;
    };
    language$(): Observable<{
        language: string;
    }>;
}
