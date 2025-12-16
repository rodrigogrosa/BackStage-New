import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").ContainerProps & import("react").RefAttributes<HTMLDivElement>>;
    parameters: {
        layout: string;
    };
    argTypes: {
        children: {
            control: false;
        };
        className: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Preview: Story;
export declare const WithPaddingY: Story;
export declare const WithPaddingTop: Story;
export declare const WithPaddingBottom: Story;
export declare const WithMarginY: Story;
export declare const WithMarginTop: Story;
export declare const WithMarginBottom: Story;
