import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").FlexProps & import("react").RefAttributes<HTMLDivElement>>;
    argTypes: {
        align: {
            control: "inline-radio";
            options: string[];
        };
        justify: {
            control: "inline-radio";
            options: string[];
        };
        direction: {
            control: "inline-radio";
            options: string[];
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const ColumnDirection: Story;
export declare const RowDirection: Story;
export declare const AlignStartInColumn: Story;
export declare const AlignStartInRow: Story;
export declare const AlignCenterInColumn: Story;
export declare const AlignCenterInRow: Story;
export declare const AlignEndInColumn: Story;
export declare const AlignEndInRow: Story;
export declare const ResponsiveAlign: Story;
export declare const ResponsiveGap: Story;
export declare const LargeGap: Story;
export declare const WithTextTruncate: Story;
