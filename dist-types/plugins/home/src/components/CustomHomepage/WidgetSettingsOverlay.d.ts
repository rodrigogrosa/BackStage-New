import { Widget } from './types';
interface WidgetSettingsOverlayProps {
    id: string;
    widget: Widget;
    handleRemove: (id: string) => void;
    handleSettingsSave: (id: string, settings: Record<string, any>) => void;
    settings?: Record<string, any>;
    deletable?: boolean;
}
export declare const WidgetSettingsOverlay: (props: WidgetSettingsOverlayProps) => import("react/jsx-runtime").JSX.Element;
export {};
