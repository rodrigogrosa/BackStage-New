import type { DialogTriggerProps as RADialogTriggerProps, ModalOverlayProps as RAModalProps, HeadingProps as RAHeadingProps } from 'react-aria-components';
/**
 * Props for the DialogTrigger component.
 * @public
 */
export interface DialogTriggerProps extends RADialogTriggerProps {
}
/**
 * Props for the Dialog component.
 * @public
 */
export interface DialogProps extends RAModalProps {
    className?: string;
    children?: React.ReactNode;
    width?: number | string;
    height?: number | string;
}
/**
 * Props for the DialogHeader component.
 * @public
 */
export interface DialogHeaderProps extends RAHeadingProps {
    children?: React.ReactNode;
    className?: string;
}
/**
 * Props for the DialogBody component.
 * @public
 */
export interface DialogBodyProps {
    children?: React.ReactNode;
    className?: string;
}
