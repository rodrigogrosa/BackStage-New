import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").SearchFieldProps & import("react").RefAttributes<HTMLDivElement>>;
    argTypes: {
        isRequired: {
            control: "boolean";
        };
        icon: {
            control: "object";
        };
        placeholder: {
            control: "text";
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Sizes: Story;
export declare const DefaultValue: Story;
export declare const WithLabel: Story;
export declare const WithDescription: Story;
export declare const Required: Story;
export declare const Disabled: Story;
export declare const WithIcon: Story;
export declare const DisabledWithIcon: Story;
export declare const ShowError: Story;
export declare const Validation: Story;
export declare const CustomField: Story;
export declare const StartCollapsed: Story;
export declare const InHeader: Story;
export declare const StartCollapsedInHeader: Story;
export declare const StartCollapsedWithButtons: Story;
export declare const StartCollapsedWithOnChange: Story;
