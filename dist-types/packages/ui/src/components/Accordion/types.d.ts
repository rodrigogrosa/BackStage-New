import type { DisclosureProps as RADisclosureProps, HeadingProps as RAHeadingProps, DisclosurePanelProps as RADisclosurePanelProps, DisclosureGroupProps as RADisclosureGroupProps } from 'react-aria-components';
/**
 * Props for the Accordion component.
 * @public
 */
export interface AccordionProps extends RADisclosureProps {
    className?: string;
}
/**
 * Props for the AccordionTrigger component.
 * @public
 */
export interface AccordionTriggerProps extends RAHeadingProps {
    className?: string;
    title?: string;
    subtitle?: string;
    children?: React.ReactNode;
}
/**
 * Props for the AccordionPanel component.
 * @public
 */
export interface AccordionPanelProps extends RADisclosurePanelProps {
    className?: string;
}
/**
 * Props for the AccordionGroup component.
 * @public
 */
export interface AccordionGroupProps extends RADisclosureGroupProps {
    className?: string;
    /**
     * Whether multiple accordions can be expanded at the same time.
     * @defaultValue false
     */
    allowsMultiple?: boolean;
}
