import { TranslationFunction } from '@backstage/core-plugin-api/alpha';
import { catalogImportTranslationRef } from '@backstage/plugin-catalog-import/alpha';
import { ReactElement } from 'react';
import { StepperApis } from '../types';
import { ImportFlows, ImportState } from '../useImportState';
export type StepConfiguration = {
    stepLabel: ReactElement;
    content: ReactElement;
};
/**
 * Defines the details of the stepper.
 *
 * @public
 */
export interface StepperProvider {
    analyze: (s: Extract<ImportState, {
        activeState: 'analyze';
    }>, opts: {
        apis: StepperApis;
        t: TranslationFunction<typeof catalogImportTranslationRef.T>;
    }) => StepConfiguration;
    prepare: (s: Extract<ImportState, {
        activeState: 'prepare';
    }>, opts: {
        apis: StepperApis;
        t: TranslationFunction<typeof catalogImportTranslationRef.T>;
    }) => StepConfiguration;
    review: (s: Extract<ImportState, {
        activeState: 'review';
    }>, opts: {
        apis: StepperApis;
        t: TranslationFunction<typeof catalogImportTranslationRef.T>;
    }) => StepConfiguration;
    finish: (s: Extract<ImportState, {
        activeState: 'finish';
    }>, opts: {
        apis: StepperApis;
        t: TranslationFunction<typeof catalogImportTranslationRef.T>;
    }) => StepConfiguration;
}
/**
 * The default stepper generation function.
 *
 * Override this function to customize the import flow. Each flow should at
 * least override the prepare operation.
 *
 * @param flow - the name of the active flow
 * @param defaults - the default steps
 * @param t - the translation function
 * @public
 */
export declare function defaultGenerateStepper(flow: ImportFlows, defaults: StepperProvider, t: TranslationFunction<typeof catalogImportTranslationRef.T>): StepperProvider;
export declare const defaultStepper: StepperProvider;
