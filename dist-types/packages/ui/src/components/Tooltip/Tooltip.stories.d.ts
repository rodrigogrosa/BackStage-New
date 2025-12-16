import type { Meta, StoryObj } from '@storybook/react-vite';
import { Placement } from '@react-types/overlays';
declare const meta: Meta<{
    children?: string;
    isOpen?: boolean;
    isDisabled?: boolean;
    placement?: Placement;
    delay?: number;
    closeDelay?: number;
}>;
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const IsOpen: Story;
export declare const IsDisabled: Story;
export declare const NoDelays: Story;
export declare const OrthogonalPlacements: Story;
export declare const WithLongText: Story;
