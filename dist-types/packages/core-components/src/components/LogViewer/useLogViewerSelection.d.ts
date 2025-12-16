import { AnsiLine } from './AnsiProcessor';
export declare function useLogViewerSelection(lines: AnsiLine[]): {
    shouldShowCopyButton(line: number): boolean;
    isSelected(line: number): boolean;
    setSelection(line: number, addRange: boolean, addNewSelection: boolean): void;
    copySelection(line: number): void;
    getHash(): string;
    selectAll(hash: string): void;
};
