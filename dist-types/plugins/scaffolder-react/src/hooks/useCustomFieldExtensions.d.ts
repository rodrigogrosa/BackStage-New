import { FieldExtensionOptions } from '../extensions';
/**
 * Hook that returns all custom field extensions from the current outlet.
 * @public
 */
export declare const useCustomFieldExtensions: <TComponentDataType = FieldExtensionOptions>(outlet: React.ReactNode) => TComponentDataType[];
