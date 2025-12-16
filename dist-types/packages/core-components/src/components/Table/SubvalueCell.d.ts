import { ReactNode } from 'react';
export type SubvalueCellClassKey = 'value' | 'subvalue';
type SubvalueCellProps = {
    value: ReactNode;
    subvalue: ReactNode;
};
export declare function SubvalueCell(props: SubvalueCellProps): import("react/jsx-runtime").JSX.Element;
export {};
