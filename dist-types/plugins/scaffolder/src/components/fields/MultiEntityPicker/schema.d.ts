import { z as zod } from 'zod';
export declare const entityQueryFilterExpressionSchema: zod.ZodRecord<zod.ZodString, zod.ZodUnion<[zod.ZodUnion<[zod.ZodString, zod.ZodObject<{
    exists: zod.ZodOptional<zod.ZodBoolean>;
}, "strip", zod.ZodTypeAny, {
    exists?: boolean | undefined;
}, {
    exists?: boolean | undefined;
}>]>, zod.ZodArray<zod.ZodString, "many">]>>;
export declare const MultiEntityPickerFieldSchema: import("@backstage/plugin-scaffolder-react").FieldSchema<string[], {
    defaultKind?: string | undefined;
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * The input props that can be specified under `ui:options` for the
 * `EntityPicker` field extension.
 */
export type MultiEntityPickerUiOptions = NonNullable<(typeof MultiEntityPickerFieldSchema.TProps.uiSchema)['ui:options']>;
export type MultiEntityPickerProps = typeof MultiEntityPickerFieldSchema.TProps;
export declare const MultiEntityPickerSchema: import("@backstage/plugin-scaffolder-react").CustomFieldExtensionSchema;
export type MultiEntityPickerFilterQuery = zod.TypeOf<typeof entityQueryFilterExpressionSchema>;
export type MultiEntityPickerFilterQueryValue = MultiEntityPickerFilterQuery[keyof MultiEntityPickerFilterQuery];
