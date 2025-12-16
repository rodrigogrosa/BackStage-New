import { TemplateEntityV1beta3 } from '@backstage/plugin-scaffolder-common';
import type { FormProps as SchemaFormProps } from '@rjsf/core';
import { UiSchema } from '@rjsf/utils';
import { JsonObject } from '@backstage/types';
/** @public  */
export type TemplateGroupFilter = {
    title?: React.ReactNode;
    filter: (entity: TemplateEntityV1beta3) => boolean;
};
/**
 * Any `@rjsf/core` form properties that are publicly exposed to the `ScaffolderPage`
 *
 * @public
 */
export type FormProps = Pick<SchemaFormProps, 'transformErrors' | 'noHtml5Validate' | 'uiSchema' | 'formContext' | 'omitExtraData' | 'liveOmit'>;
/**
 * The props for the Last Step in scaffolder template form.
 * Which represents the summary of the input provided by the end user.
 *
 * @public
 */
export type ReviewStepProps = {
    disableButtons: boolean;
    formData: JsonObject;
    handleBack: () => void;
    handleReset: () => void;
    handleCreate: () => void;
    steps: {
        uiSchema: UiSchema;
        mergedSchema: JsonObject;
        schema: JsonObject;
    }[];
};
