type Curve = 'curveStepBefore' | 'curveMonotoneX';
export type Props = {
    value: Curve;
    onChange: (value: 'curveStepBefore' | 'curveMonotoneX') => void;
};
export declare const CurveFilter: ({ value, onChange }: Props) => import("react/jsx-runtime").JSX.Element;
export {};
