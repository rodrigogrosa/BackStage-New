import type { Transformer } from './transformer';
import { ScmIntegrationRegistry } from '@backstage/integration';
export declare const addGitFeedbackLink: (scmIntegrationsApi: ScmIntegrationRegistry) => Transformer;
