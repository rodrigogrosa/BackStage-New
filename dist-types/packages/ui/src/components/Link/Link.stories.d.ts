import type { StoryFn, StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").LinkProps & import("react").RefAttributes<HTMLAnchorElement>>;
    args: {
        children: string;
    };
    decorators: ((Story: StoryFn) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const ExternalLink: Story;
export declare const AllVariants: Story;
export declare const AllColors: Story;
export declare const AllWeights: Story;
export declare const Truncate: Story;
export declare const Responsive: Story;
export declare const Playground: Story;
