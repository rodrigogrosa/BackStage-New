import { ReactNode } from 'react';
import { BottomLinkProps } from '../../layout/BottomLink';
import { InfoCardVariants } from '../../layout/InfoCard';
import { GaugePropsGetColor } from './Gauge';
type Props = {
    title: string;
    subheader?: string;
    variant?: InfoCardVariants;
    /** Progress in % specified as decimal, e.g. "0.23" */
    progress: number;
    alignGauge?: 'normal' | 'bottom';
    size?: 'normal' | 'small';
    description?: ReactNode;
    icon?: ReactNode;
    inverse?: boolean;
    deepLink?: BottomLinkProps;
    getColor?: GaugePropsGetColor;
};
/** @public */
export type GaugeCardClassKey = 'root';
/**
 * {@link Gauge} with header, subheader and footer
 *
 * @public
 *
 */
export declare function GaugeCard(props: Props): import("react/jsx-runtime").JSX.Element;
export {};
