import { OpaqueType } from '@internal/opaque';
import { z } from 'zod';
import { FormFieldExtensionData, FormField } from '@backstage/plugin-scaffolder-react/alpha';
/** @alpha */
export declare const OpaqueFormField: OpaqueType<{
    public: FormField;
    versions: FormFieldExtensionData<z.ZodType, z.ZodType> & {
        readonly version: "v1";
    };
}>;
