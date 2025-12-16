import { TooltipProps as AriaTooltipProps } from 'react-aria-components';
/** @public */
export interface TooltipProps extends Omit<AriaTooltipProps, 'children'> {
    children: React.ReactNode;
}
