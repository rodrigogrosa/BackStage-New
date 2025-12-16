import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: (props: import("./types").SkeletonProps) => import("react/jsx-runtime").JSX.Element;
    argTypes: {
        rounded: {
            control: "boolean";
        };
        width: {
            control: "number";
        };
        height: {
            control: "number";
        };
    };
    args: {
        width: number;
        height: number;
        rounded: false;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Rounded: Story;
export declare const Demo1: Story;
export declare const Demo2: Story;
