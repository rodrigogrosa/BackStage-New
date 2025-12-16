import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: (props: import("./types").MenuTriggerProps) => import("react/jsx-runtime").JSX.Element;
    decorators: ((Story: import("storybook/internal/csf").PartialStoryFn<import("@storybook/react").ReactRenderer, {
        children: import("react").ReactNode;
        trigger?: import("@react-types/menu").MenuTriggerType | undefined;
        isOpen?: boolean | undefined;
        defaultOpen?: boolean | undefined;
        onOpenChange?: ((isOpen: boolean) => void) | undefined;
    }>) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const PreviewListbox: Story;
export declare const PreviewListboxMultiple: Story;
export declare const Submenu: Story;
export declare const Virtualized: Story;
export declare const VirtualizedMaxHeight: Story;
