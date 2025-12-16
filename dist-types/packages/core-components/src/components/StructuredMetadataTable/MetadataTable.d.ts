import { WithStyles } from '@material-ui/core/styles';
import { ReactNode } from 'react';
export type MetadataTableTitleCellClassKey = 'root';
export type MetadataTableCellClassKey = 'root';
export type MetadataTableListClassKey = 'root';
export type MetadataTableListItemClassKey = 'root' | 'random';
export declare const MetadataTable: ({ dense, children, }: {
    dense?: boolean;
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export declare const MetadataTableItem: ({ title, children, ...rest }: {
    title: string;
    children: ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
interface StyleProps extends WithStyles {
    children?: ReactNode;
}
export declare const MetadataList: import("react").ComponentType<Pick<StyleProps, "children"> & import("@material-ui/styles").StyledComponentProps<"root">>;
export declare const MetadataListItem: import("react").ComponentType<Pick<StyleProps, "children"> & import("@material-ui/styles").StyledComponentProps<"root" | "random">>;
export {};
