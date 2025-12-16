import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").GridProps & import("react").RefAttributes<HTMLDivElement>>;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const LargeGap: Story;
export declare const ColumnSizes: Story;
export declare const RowAndColumns: Story;
