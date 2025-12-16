import type { Option } from './types';
interface SelectContentProps {
    searchable?: boolean;
    searchPlaceholder?: string;
    options?: Array<Option>;
}
export declare function SelectContent({ searchable, searchPlaceholder, options, }: SelectContentProps): import("react/jsx-runtime").JSX.Element;
export {};
