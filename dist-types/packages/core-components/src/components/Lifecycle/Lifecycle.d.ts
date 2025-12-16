import CSS from 'csstype';
type Props = CSS.Properties & {
    shorthand?: boolean;
    alpha?: boolean;
};
export type LifecycleClassKey = 'alpha' | 'beta';
export declare function Lifecycle(props: Props): import("react/jsx-runtime").JSX.Element;
export {};
