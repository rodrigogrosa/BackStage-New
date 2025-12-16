import type { Transformer } from './transformer';
type OnCssReadyOptions = {
    onLoading: () => void;
    onLoaded: () => void;
};
export declare const onCssReady: ({ onLoading, onLoaded, }: OnCssReadyOptions) => Transformer;
export {};
