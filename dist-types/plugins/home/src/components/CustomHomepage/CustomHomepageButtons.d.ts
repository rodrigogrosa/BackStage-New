interface CustomHomepageButtonsProps {
    editMode: boolean;
    numWidgets: number;
    clearLayout: () => void;
    setAddWidgetDialogOpen: (open: boolean) => void;
    changeEditMode: (mode: boolean) => void;
    defaultConfigAvailable: boolean;
    restoreDefault: () => void;
}
export declare const CustomHomepageButtons: (props: CustomHomepageButtonsProps) => import("react/jsx-runtime").JSX.Element;
export {};
