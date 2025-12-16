import { FieldValidation } from '@rjsf/utils';
import { MultiEntityPickerProps } from './schema';
export { MultiEntityPickerSchema } from './schema';
/**
 * The underlying component that is rendered in the form for the `MultiEntityPicker`
 * field extension.
 */
export declare const MultiEntityPicker: (props: MultiEntityPickerProps) => import("react/jsx-runtime").JSX.Element;
export declare const validateMultiEntityPickerValidation: (values: string[], validation: FieldValidation) => void;
