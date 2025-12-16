import { TooltipProps } from '@material-ui/core/Tooltip';
type Props = {
    text?: string | undefined;
    title?: TooltipProps['title'];
    line?: number | undefined;
    placement?: TooltipProps['placement'];
    tooltipClasses?: TooltipProps['classes'];
};
export type OverflowTooltipClassKey = 'container';
export declare function OverflowTooltip(props: Props): import("react/jsx-runtime").JSX.Element;
export {};
