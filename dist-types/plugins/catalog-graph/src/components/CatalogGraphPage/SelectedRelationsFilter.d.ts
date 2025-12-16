/** @public */
export type SelectedRelationsFilterClassKey = 'formControl';
export type Props = {
    relations?: string[];
    value: string[] | undefined;
    onChange: (value: string[] | undefined) => void;
};
export declare const SelectedRelationsFilter: (props: Props) => import("react/jsx-runtime").JSX.Element;
