import { TemplateAction } from './actions';
/**
 * Extension point for managing scaffolder actions.
 *
 * @public
 */
export interface ScaffolderActionsExtensionPoint {
    addActions(...actions: TemplateAction<any, any, any>[]): void;
}
/**
 * Extension point for managing scaffolder actions.
 *
 * @public
 */
export declare const scaffolderActionsExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<ScaffolderActionsExtensionPoint>;
