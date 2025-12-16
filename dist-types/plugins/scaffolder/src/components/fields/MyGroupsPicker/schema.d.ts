/**
 * Field schema for the MyGroupsPicker.
 * @public
 */
export declare const MyGroupsPickerFieldSchema: import("@backstage/plugin-scaffolder-react").FieldSchema<string, any>;
/**
 * UI options for the MyGroupsPicker.
 * @public
 */
export type MyGroupsPickerUiOptions = NonNullable<(typeof MyGroupsPickerFieldSchema.TProps.uiSchema)['ui:options']>;
/**
 * Props for the MyGroupsPicker.
 */
export type MyGroupsPickerProps = typeof MyGroupsPickerFieldSchema.TProps;
/**
 * Schema for the MyGroupsPicker.
 * @public
 */
export declare const MyGroupsPickerSchema: import("@backstage/plugin-scaffolder-react").CustomFieldExtensionSchema;
