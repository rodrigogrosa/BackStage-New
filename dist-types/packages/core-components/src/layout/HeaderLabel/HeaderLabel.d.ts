import { ReactNode, PropsWithChildren } from 'react';
/** @public */
export type HeaderLabelClassKey = 'root' | 'label' | 'value';
type HeaderLabelContentProps = PropsWithChildren<{
    value: ReactNode;
    className: string;
    typographyRootComponent?: keyof JSX.IntrinsicElements;
}>;
type HeaderLabelProps = {
    label: string;
    value?: HeaderLabelContentProps['value'];
    contentTypograpyRootComponent?: HeaderLabelContentProps['typographyRootComponent'];
    url?: string;
};
/**
 * Additional label to main {@link Header}
 *
 * @public
 *
 */
export declare function HeaderLabel(props: HeaderLabelProps): import("react/jsx-runtime").JSX.Element;
export {};
