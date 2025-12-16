import { HeaderLabel } from './HeaderLabel';
declare const _default: {
    title: string;
    component: typeof HeaderLabel;
};
export default _default;
type HeaderLabelProps = {
    label: string;
    value?: string;
    url?: string;
};
export declare const Default: {
    (args: HeaderLabelProps): import("react/jsx-runtime").JSX.Element;
    args: {
        label: string;
        value: string;
        url: string;
    };
};
