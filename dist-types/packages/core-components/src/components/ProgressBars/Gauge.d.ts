import { BackstagePalette } from '@backstage/theme';
import { ReactNode } from 'react';
/** @public */
export type GaugeClassKey = 'root' | 'overlay' | 'description' | 'circle' | 'colorUnknown';
/** @public */
export type GaugeProps = {
    value: number;
    fractional?: boolean;
    inverse?: boolean;
    unit?: string;
    max?: number;
    size?: 'normal' | 'small';
    description?: ReactNode;
    getColor?: GaugePropsGetColor;
    relativeToMax?: boolean;
    decimalDigits?: number;
};
/** @public */
export type GaugePropsGetColorOptions = {
    palette: BackstagePalette;
    value: number;
    inverse?: boolean;
    max?: number;
};
/** @public */
export type GaugePropsGetColor = (args: GaugePropsGetColorOptions) => string;
export declare const getProgressColor: GaugePropsGetColor;
/**
 * Circular Progress Bar
 *
 * @public
 *
 */
export declare function Gauge(props: GaugeProps): import("react/jsx-runtime").JSX.Element;
