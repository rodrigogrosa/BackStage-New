import { TabProps } from '@material-ui/core/Tab';
import { ChangeEvent, PropsWithChildren, ReactElement, ReactNode } from 'react';
import { BottomLinkProps } from '../BottomLink';
import { ErrorBoundaryProps } from '../ErrorBoundary';
export type TabbedCardClassKey = 'root' | 'indicator';
/** @public */
export type BoldHeaderClassKey = 'root' | 'title' | 'subheader';
type Props = {
    /** @deprecated Use errorBoundaryProps instead */
    slackChannel?: string;
    errorBoundaryProps?: ErrorBoundaryProps;
    children?: ReactElement<TabProps>[];
    onChange?: (event: ChangeEvent<{}>, value: number | string) => void;
    title?: string;
    value?: number | string;
    deepLink?: BottomLinkProps;
};
export declare function TabbedCard(props: PropsWithChildren<Props>): import("react/jsx-runtime").JSX.Element;
/** @public */
export type CardTabClassKey = 'root' | 'selected';
type CardTabProps = TabProps & {
    children: ReactNode;
};
/**
 * Card tab component used in {@link TabbedCard}
 *
 * @public
 *
 */
export declare function CardTab(props: PropsWithChildren<CardTabProps>): import("react/jsx-runtime").JSX.Element;
export {};
