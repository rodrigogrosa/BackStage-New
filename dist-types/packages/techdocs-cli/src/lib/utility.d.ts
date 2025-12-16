import { ParsedLocationAnnotation } from '@backstage/plugin-techdocs-node';
import * as winston from 'winston';
import { Writable } from 'stream';
export declare const convertTechDocsRefToLocationAnnotation: (techdocsRef: string) => ParsedLocationAnnotation;
export declare const createLogger: ({ verbose, }: {
    verbose: boolean;
}) => winston.Logger;
export declare const getLogStream: (logger: winston.Logger) => Writable;
