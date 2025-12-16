import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").AccordionProps & import("react").RefAttributes<HTMLDivElement>>;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithSubtitle: Story;
export declare const CustomTrigger: Story;
export declare const DefaultExpanded: Story;
export declare const GroupSingleOpen: Story;
export declare const GroupMultipleOpen: Story;
