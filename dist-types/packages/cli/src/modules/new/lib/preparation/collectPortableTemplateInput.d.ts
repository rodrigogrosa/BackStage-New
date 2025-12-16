import { DistinctQuestion } from 'inquirer';
import { PortableTemplateConfig, PortableTemplateInput, PortableTemplateParams, PortableTemplateRole } from '../types';
import { PortableTemplate } from '../types';
type CollectTemplateParamsOptions = {
    config: PortableTemplateConfig;
    template: PortableTemplate;
    prefilledParams: PortableTemplateParams;
};
export declare function collectPortableTemplateInput(options: CollectTemplateParamsOptions): Promise<PortableTemplateInput>;
export declare function namePrompt(): DistinctQuestion;
export declare function pluginIdPrompt(): DistinctQuestion;
export declare function moduleIdIdPrompt(): DistinctQuestion;
export declare function getPromptsForRole(role: PortableTemplateRole): Array<DistinctQuestion>;
export declare function ownerPrompt(): DistinctQuestion;
export {};
