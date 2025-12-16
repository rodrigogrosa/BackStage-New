import type { StoryObj } from '@storybook/react-vite';
import { TablePagination } from './TablePagination';
declare const meta: {
    title: string;
    component: typeof TablePagination;
    argTypes: {
        offset: {
            control: "number";
        };
        pageSize: {
            control: "radio";
            options: number[];
        };
        rowCount: {
            control: "number";
        };
        showPageSizeOptions: {
            control: "boolean";
            defaultValue: boolean;
        };
        setOffset: {
            action: string;
        };
        setPageSize: {
            action: string;
        };
    };
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
