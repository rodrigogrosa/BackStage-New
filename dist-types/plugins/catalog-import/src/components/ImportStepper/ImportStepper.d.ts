import { InfoCardVariants } from '@backstage/core-components';
import { TranslationFunction } from '@backstage/core-plugin-api/alpha';
import { catalogImportTranslationRef } from '@backstage/plugin-catalog-import/alpha';
import { ImportFlows } from '../useImportState';
import { StepperProvider } from './defaults';
/**
 * Props for {@link ImportStepper}.
 *
 * @public
 */
export interface ImportStepperProps {
    initialUrl?: string;
    generateStepper?: (flow: ImportFlows, defaults: StepperProvider, t: TranslationFunction<typeof catalogImportTranslationRef.T>) => StepperProvider;
    variant?: InfoCardVariants;
}
/**
 * The stepper that holds the different import stages.
 *
 * @public
 */
export declare const ImportStepper: (props: ImportStepperProps) => import("react/jsx-runtime").JSX.Element;
