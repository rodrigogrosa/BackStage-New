import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: {
        <T extends import("react").ElementType = "p">(props: import("./types").TextProps<T> & {
            ref?: React.ComponentPropsWithRef<T>["ref"];
        }): React.ReactElement<import("./types").TextProps<T>, T>;
        displayName: string;
    };
    args: {
        children: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const AllVariants: Story;
export declare const AllWeights: Story;
export declare const AllColors: Story;
export declare const Truncate: Story;
export declare const Responsive: Story;
export declare const WrappedInLink: Story;
export declare const CustomRender: Story;
export declare const Playground: Story;
