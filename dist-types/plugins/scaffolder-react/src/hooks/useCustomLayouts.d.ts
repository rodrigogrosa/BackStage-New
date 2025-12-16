import { LayoutOptions } from '../layouts';
/**
 * Hook that returns all custom field extensions from the current outlet.
 * @public
 */
export declare const useCustomLayouts: <TComponentDataType = LayoutOptions<any>>(outlet: React.ReactNode) => TComponentDataType[];
