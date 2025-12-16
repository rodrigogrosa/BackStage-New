import type { Breakpoint } from '../types';
export declare const breakpoints: {
    name: string;
    id: Breakpoint;
    value: number;
}[];
/** @public */
export declare const useBreakpoint: () => {
    breakpoint: Breakpoint;
    up: (key: Breakpoint) => boolean;
    down: (key: Breakpoint) => boolean;
};
