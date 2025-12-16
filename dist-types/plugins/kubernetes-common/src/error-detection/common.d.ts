import { DetectedError, ErrorMapper } from './types';
export declare const detectErrorsInObjects: <T>(objects: T[], errorMappers: ErrorMapper<T>[]) => DetectedError[];
