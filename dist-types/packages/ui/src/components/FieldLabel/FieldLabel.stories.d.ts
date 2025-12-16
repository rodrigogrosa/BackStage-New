import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").FieldLabelProps & import("react").RefAttributes<HTMLDivElement>>;
    argTypes: {
        label: {
            control: "text";
        };
        secondaryLabel: {
            control: "text";
        };
        description: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithSecondaryLabel: Story;
export declare const WithDescription: Story;
export declare const WithAllFields: Story;
