import { Entity } from '@backstage/catalog-model';
export type TemplateOption = {
    label: string;
    value: Entity;
};
export declare function TemplateEditorToolbarTemplatesMenu(props: {
    options: TemplateOption[];
    selectedOption?: TemplateOption;
    onSelectOption: (option: TemplateOption) => void;
}): import("react/jsx-runtime").JSX.Element;
