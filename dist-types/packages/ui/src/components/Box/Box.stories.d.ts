import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").BoxProps & import("react").RefAttributes<HTMLDivElement>>;
    argTypes: {
        as: {
            control: {
                type: "select";
            };
            options: string[];
        };
        children: {
            control: false;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Margin: Story;
export declare const ResponsiveMargin: Story;
export declare const CustomMargin: Story;
export declare const CustomResponsiveMargin: Story;
export declare const Padding: Story;
export declare const ResponsivePadding: Story;
export declare const CustomPadding: Story;
export declare const CustomResponsivePadding: Story;
export declare const Display: Story;
