import { HeaderIconLinkRow } from '../HeaderIconLinkRow';
import { IconLinkVerticalProps } from './IconLinkVertical';
type Props = {
    links: IconLinkVerticalProps[];
};
declare const _default: {
    title: string;
    component: typeof HeaderIconLinkRow;
};
export default _default;
export declare const Default: {
    (args: Props): import("react/jsx-runtime").JSX.Element;
    args: {
        links: {
            color: string;
            disabled: boolean;
            href: string;
            label: string;
            title: string;
        }[];
    };
};
