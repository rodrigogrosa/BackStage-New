import { GaugePropsGetColor } from './Gauge';
type Props = {
    /**
     * Progress value between 0.0 - 1.0.
     */
    value: number;
    width?: 'thick' | 'thin';
    getColor?: GaugePropsGetColor;
};
export declare function LinearGauge(props: Props): import("react/jsx-runtime").JSX.Element | null;
export {};
