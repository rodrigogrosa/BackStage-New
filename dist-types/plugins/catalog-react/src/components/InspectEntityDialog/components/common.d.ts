import { ReactNode } from 'react';
export declare function ListItemText(props: {
    primary: ReactNode;
    secondary?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function ListSubheader(props: {
    children?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function Container(props: {
    title: ReactNode;
    helpLink?: string;
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function KeyValueListItem(props: {
    indent?: boolean;
    entry: [string, string];
}): import("react/jsx-runtime").JSX.Element;
export declare function HelpIcon(props: {
    to: string;
}): import("react/jsx-runtime").JSX.Element;
