interface EditorIntroProps {
    style?: JSX.IntrinsicElements['div']['style'];
    onSelect?: (option: 'create-template' | 'local' | 'form' | 'field-explorer') => void;
}
export declare function TemplateEditorIntro(props: EditorIntroProps): import("react/jsx-runtime").JSX.Element;
export {};
