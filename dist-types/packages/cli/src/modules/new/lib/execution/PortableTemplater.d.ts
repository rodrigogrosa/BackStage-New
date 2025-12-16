import { PortableTemplateParams } from '../types';
type CreatePortableTemplaterOptions = {
    values?: PortableTemplateParams;
    templatedValues?: Record<string, string>;
};
export declare class PortableTemplater {
    #private;
    static create(options?: CreatePortableTemplaterOptions): Promise<PortableTemplater>;
    private constructor();
    template(content: string): string;
    appendTemplatedValues(record: Record<string, string>): void;
}
export {};
