/** @public */
export type SelectedKindsFilterClassKey = 'formControl';
export type Props = {
    value: string[] | undefined;
    onChange: (value: string[] | undefined) => void;
};
export declare const SelectedKindsFilter: ({ value, onChange }: Props) => import("react/jsx-runtime").JSX.Element;
