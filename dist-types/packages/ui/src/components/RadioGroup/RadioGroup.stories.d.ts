import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").RadioGroupProps & import("react").RefAttributes<HTMLDivElement>>;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Horizontal: Story;
export declare const Disabled: Story;
export declare const DisabledSingle: Story;
export declare const DisabledAndSelected: Story;
export declare const Invalid: Story;
export declare const Validation: Story;
export declare const ReadOnly: Story;
