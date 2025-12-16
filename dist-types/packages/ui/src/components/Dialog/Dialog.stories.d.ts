import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("@backstage/ui").DialogProps & import("react").RefAttributes<HTMLDivElement>>;
    args: {
        isOpen: undefined;
        defaultOpen: undefined;
    };
    argTypes: {
        isOpen: {
            control: "boolean";
        };
        defaultOpen: {
            control: "boolean";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Open: Story;
export declare const NoTrigger: Story;
export declare const FixedWidth: Story;
export declare const FixedHeight: Story;
export declare const FixedWidthAndHeight: Story;
export declare const FullWidthAndHeight: Story;
export declare const Confirmation: Story;
export declare const WithForm: Story;
export declare const PreviewFixedWidthAndHeight: Story;
export declare const PreviewWithForm: Story;
