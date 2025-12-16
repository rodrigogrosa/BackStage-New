import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: (props: import("./types").HeaderProps) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const WithTabs: Story;
export declare const WithCustomActions: Story;
export declare const WithAllOptionsAndTabs: Story;
export declare const WithHeaderPage: Story;
export declare const WithLayout: Story;
export declare const WithLayoutNoTabs: Story;
export declare const WithEverything: Story;
export declare const WithMockedURLCampaigns: Story;
export declare const WithMockedURLIntegrations: Story;
export declare const WithMockedURLNoMatch: Story;
export declare const WithTabsMatchingStrategies: Story;
export declare const WithTabsExactMatching: Story;
export declare const WithTabsPrefixMatchingDeep: Story;
