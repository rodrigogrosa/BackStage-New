import { Content } from './Content';
declare const _default: {
    title: string;
    component: typeof Content;
};
export default _default;
type Props = {
    stretch?: boolean;
    noPadding?: boolean;
    className?: string;
};
export declare const Default: {
    (args: Props): import("react/jsx-runtime").JSX.Element;
    args: {
        stretch: boolean;
        noPadding: boolean;
    };
};
export declare const WithNoPadding: {
    (args: Props): import("react/jsx-runtime").JSX.Element;
    args: {
        stretch: boolean;
        noPadding: boolean;
    };
};
