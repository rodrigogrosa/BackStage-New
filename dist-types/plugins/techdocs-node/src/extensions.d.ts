import { DocsBuildStrategy } from './techdocsTypes';
import { PreparerBase, PublisherBase, PublisherType, RemoteProtocol, TechdocsGenerator } from './stages';
import * as winston from 'winston';
import { PublisherSettings } from './stages/publish/types';
/**
 * Extension point type for configuring TechDocs builds.
 *
 * @public
 */
export interface TechdocsBuildsExtensionPoint {
    setBuildStrategy(buildStrategy: DocsBuildStrategy): void;
    setBuildLogTransport(transport: winston.transport): void;
}
/**
 * Extension point for configuring TechDocs builds.
 *
 * @public
 */
export declare const techdocsBuildsExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechdocsBuildsExtensionPoint>;
/**
 * Extension point type for configuring a custom TechDocs generator
 *
 * @public
 */
export interface TechdocsGeneratorExtensionPoint {
    setTechdocsGenerator(generator: TechdocsGenerator): void;
}
/**
 * Extension point for configuring a custom TechDocs generator
 *
 * @public
 */
export declare const techdocsGeneratorExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechdocsGeneratorExtensionPoint>;
/**
 * Extension point type for configuring a custom TechDocs preparer
 *
 * @public
 */
export interface TechdocsPreparerExtensionPoint {
    registerPreparer(protocol: RemoteProtocol, preparer: PreparerBase): void;
}
/**
 * Extension point for configuring a custom TechDocs preparer
 *
 * @public
 */
export declare const techdocsPreparerExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechdocsPreparerExtensionPoint>;
/**
 * Extension point type for configuring a custom TechDocs publisher
 *
 * @public
 */
export interface TechdocsPublisherExtensionPoint {
    registerPublisher(type: PublisherType, publisher: PublisherBase): void;
    registerPublisherSettings<T extends keyof PublisherSettings>(publisher: T, settings: PublisherSettings[T]): void;
}
/**
 * Extension point for configuring a custom TechDocs publisher
 *
 * @public
 */
export declare const techdocsPublisherExtensionPoint: import("@backstage/backend-plugin-api").ExtensionPoint<TechdocsPublisherExtensionPoint>;
