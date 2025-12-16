import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").SelectProps<"multiple" | "single"> & import("react").RefAttributes<HTMLDivElement>>;
    args: {
        style: {
            width: number;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Searchable: Story;
export declare const MultipleSelection: Story;
export declare const SearchableMultiple: Story;
export declare const Preview: Story;
export declare const WithLabel: Story;
export declare const WithFullWidth: Story;
export declare const WithLabelAndDescription: Story;
export declare const WithIcon: Story;
export declare const Sizes: Story;
export declare const Required: Story;
export declare const Disabled: Story;
export declare const DisabledOption: Story;
export declare const NoOptions: Story;
export declare const WithValue: Story;
export declare const WithDefaultValue: Story;
export declare const WithManyOptions: Story;
export declare const WithError: Story;
export declare const WithLongNames: Story;
export declare const WithLongNamesAndPadding: Story;
export declare const WithAccessibilityProps: Story;
