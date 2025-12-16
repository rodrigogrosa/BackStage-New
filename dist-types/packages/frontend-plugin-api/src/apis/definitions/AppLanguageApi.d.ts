import { ApiRef } from '../system';
import { Observable } from '@backstage/types';
/** @public */
export type AppLanguageApi = {
    getAvailableLanguages(): {
        languages: string[];
    };
    setLanguage(language?: string): void;
    getLanguage(): {
        language: string;
    };
    language$(): Observable<{
        language: string;
    }>;
};
/**
 * @public
 */
export declare const appLanguageApiRef: ApiRef<AppLanguageApi>;
