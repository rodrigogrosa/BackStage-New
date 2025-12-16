/**
 * Common functionalities for TechDocs, to be shared between techdocs-backend plugin and techdocs-cli
 *
 * @packageDocumentation
 */
export * from './stages';
export * from './helpers';
export * from './techdocsTypes';
export { techdocsBuildsExtensionPoint, techdocsGeneratorExtensionPoint, techdocsPreparerExtensionPoint, techdocsPublisherExtensionPoint, type TechdocsBuildsExtensionPoint, type TechdocsGeneratorExtensionPoint, type TechdocsPreparerExtensionPoint, type TechdocsPublisherExtensionPoint, } from './extensions';
