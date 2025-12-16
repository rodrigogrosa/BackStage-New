import type { StoryFn, StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").ButtonLinkProps & import("react").RefAttributes<HTMLAnchorElement>>;
    decorators: ((Story: StoryFn) => import("react/jsx-runtime").JSX.Element)[];
    argTypes: {
        size: {
            control: "select";
            options: string[];
        };
        variant: {
            control: "select";
            options: string[];
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Variants: Story;
export declare const Sizes: Story;
export declare const WithIcons: Story;
export declare const FullWidth: Story;
export declare const Disabled: Story;
export declare const Responsive: Story;
