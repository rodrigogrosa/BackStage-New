import { z } from 'zod';
import { CustomFieldValidator, FieldExtensionComponentProps, FieldSchema } from '@backstage/plugin-scaffolder-react';
/** @alpha */
export type FormFieldExtensionData<TReturnValue extends z.ZodType = z.ZodType, TUiOptions extends z.ZodType = z.ZodType> = {
    name: string;
    component: (props: FieldExtensionComponentProps<z.output<TReturnValue>, z.output<TUiOptions>>) => JSX.Element | null;
    validation?: CustomFieldValidator<z.output<TReturnValue>, z.output<TUiOptions>>;
    schema?: FieldSchema<z.output<TReturnValue>, z.output<TUiOptions>>;
};
