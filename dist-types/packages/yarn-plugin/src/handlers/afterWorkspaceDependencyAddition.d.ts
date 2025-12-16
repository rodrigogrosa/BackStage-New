import { Descriptor, Workspace } from '@yarnpkg/core';
import { suggestUtils } from '@yarnpkg/plugin-essentials';
export declare const afterWorkspaceDependencyAddition: (workspace: Workspace, _target: suggestUtils.Target, descriptor: Descriptor, _strategies: Array<suggestUtils.Strategy>) => Promise<void>;
