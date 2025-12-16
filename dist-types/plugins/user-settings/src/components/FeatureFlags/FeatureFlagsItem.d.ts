import { FeatureFlag } from '@backstage/core-plugin-api';
type Props = {
    flag: FeatureFlag;
    enabled: boolean;
    toggleHandler: Function;
};
export declare const FlagItem: ({ flag, enabled, toggleHandler }: Props) => import("react/jsx-runtime").JSX.Element;
export {};
