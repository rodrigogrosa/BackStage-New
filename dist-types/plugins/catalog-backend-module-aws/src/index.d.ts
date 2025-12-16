/**
 * A Backstage catalog backend module that helps integrate towards AWS
 *
 * @packageDocumentation
 */
export { default } from './module';
export * from './processors';
export * from './providers';
export * from './types';
export * from './constants';
export { defaultEksClusterEntityTransformer } from './lib';
