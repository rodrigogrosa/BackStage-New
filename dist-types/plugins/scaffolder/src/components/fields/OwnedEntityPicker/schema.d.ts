/**
 * @public
 */
export declare const OwnedEntityPickerFieldSchema: import("@backstage/plugin-scaffolder-react").FieldSchema<string, {
    defaultKind?: string | undefined;
    defaultNamespace?: string | false | undefined;
    catalogFilter?: Record<string, string | string[] | {
        exists?: boolean | undefined;
    }> | Record<string, string | string[] | {
        exists?: boolean | undefined;
    }>[] | undefined;
    allowedKinds?: string[] | undefined;
    allowArbitraryValues?: boolean | undefined;
}>;
/**
 * The input props that can be specified under `ui:options` for the
 * `OwnedEntityPicker` field extension.
 * @public
 */
export type OwnedEntityPickerUiOptions = NonNullable<(typeof OwnedEntityPickerFieldSchema.TProps.uiSchema)['ui:options']>;
export type OwnedEntityPickerProps = typeof OwnedEntityPickerFieldSchema.TProps;
export declare const OwnedEntityPickerSchema: import("@backstage/plugin-scaffolder-react").CustomFieldExtensionSchema;
