import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: import("react").ForwardRefExoticComponent<import("./types").CardProps & import("react").RefAttributes<HTMLDivElement>>;
    subcomponents: {
        CardHeader: import("react").ForwardRefExoticComponent<import("./types").CardHeaderProps & import("react").RefAttributes<HTMLDivElement>>;
        CardBody: import("react").ForwardRefExoticComponent<import("./types").CardBodyProps & import("react").RefAttributes<HTMLDivElement>>;
        CardFooter: import("react").ForwardRefExoticComponent<import("./types").CardFooterProps & import("react").RefAttributes<HTMLDivElement>>;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const CustomSize: Story;
export declare const WithLongBody: Story;
export declare const WithListRow: Story;
