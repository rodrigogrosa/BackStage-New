import { Widget } from './types';
interface AddWidgetDialogProps {
    widgets: Widget[];
    handleAdd: (widget: Widget) => void;
}
export declare const AddWidgetDialog: (props: AddWidgetDialogProps) => import("react/jsx-runtime").JSX.Element;
export {};
