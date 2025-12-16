import { TranslationFunction } from '../apis/definitions/TranslationApi';
import { TranslationRef } from './TranslationRef';
/** @public */
export declare const useTranslationRef: <TMessages extends { [key in string]: string; }>(translationRef: TranslationRef<string, TMessages>) => {
    t: TranslationFunction<TMessages>;
};
